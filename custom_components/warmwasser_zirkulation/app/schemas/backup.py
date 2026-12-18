"""Portable backups of control settings and learning data (no HA imports).

A backup lets a new installation start with the learned profiles of an older
one. It deliberately carries no entity IDs, runtime counters or pump deadlines:
devices are chosen again in the new installation, and an imported backup never
enables automatic starts by itself.
"""
from __future__ import annotations

from copy import deepcopy
from datetime import date, datetime
from math import isfinite

from ..models.detection import DetectorConfig, LearningModel
from ..services.usage import UsageHistory
from .control import validate_control_settings

BACKUP_FORMAT = 'warmwasser_zirkulation.backup'
BACKUP_VERSION = 1
MAX_SAMPLES = 512
# Slopes are K/min. The detector already caps a single step at 12 K, so a
# learned threshold above 12 K/min would only ever suppress detection.
MIN_THRESHOLD = DetectorConfig().min_slope
MAX_THRESHOLD = DetectorConfig().max_step
MAX_SLOPE = DetectorConfig().max_step * 60

_TOP_LEVEL = {'format', 'version', 'exported_at', 'settings', 'learning'}
_LEARNING = {'days', 'learning_samples', 'threshold', 'last_event'}


def build_backup(settings: dict, runtime_seconds: int, max_starts: int, observations: dict,
                 exported_at: datetime) -> dict:
    """Create a JSON-serializable backup from validated in-memory state."""
    if exported_at.utcoffset() is None:
        raise ValueError('Export time needs a timezone')
    values = validate_control_settings({**settings, 'runtime_seconds': runtime_seconds, 'max_starts': max_starts})
    return {
        'format': BACKUP_FORMAT,
        'version': BACKUP_VERSION,
        'exported_at': exported_at.isoformat(),
        'settings': values,
        'learning': {
            'days': deepcopy(observations.get('days', {})),
            'learning_samples': list(observations.get('learning_samples', [])),
            'threshold': observations.get('threshold', LearningModel().threshold),
            'last_event': observations.get('last_event'),
        },
    }


def _aware(value, name):
    if value is None:
        return None
    if not isinstance(value, str):
        raise ValueError(f'invalid_{name}')
    try:
        parsed = datetime.fromisoformat(value)
    except ValueError:
        raise ValueError(f'invalid_{name}') from None
    if parsed.utcoffset() is None:
        raise ValueError(f'invalid_{name}')
    return parsed


def _slope(value, maximum):
    return type(value) in (int, float) and isfinite(value) and 0 < value <= maximum


def parse_backup(payload, today: date) -> dict:
    """Validate an untrusted backup and return the normalized data to apply.

    Raises ValueError with a short, non-sensitive code for every malformed input.
    """
    if not isinstance(payload, dict) or set(payload) != _TOP_LEVEL:
        raise ValueError('invalid_backup')
    if payload['format'] != BACKUP_FORMAT:
        raise ValueError('invalid_backup_format')
    if type(payload['version']) is not int or payload['version'] != BACKUP_VERSION:
        raise ValueError('unsupported_backup_version')
    _aware(payload['exported_at'], 'export_time')

    settings = payload['settings']
    if not isinstance(settings, dict) or not {'runtime_seconds', 'max_starts'} <= set(settings):
        raise ValueError('invalid_settings')
    settings = validate_control_settings(settings)

    learning = payload['learning']
    if not isinstance(learning, dict) or set(learning) != _LEARNING:
        raise ValueError('invalid_learning')
    try:
        history = UsageHistory(learning['days'])
    except (KeyError, TypeError, AttributeError):
        raise ValueError('invalid_learning') from None
    history.prune(today)

    samples = learning['learning_samples']
    if (not isinstance(samples, list) or len(samples) > MAX_SAMPLES
            or any(not _slope(value, MAX_SLOPE) for value in samples)):
        raise ValueError('invalid_learning')
    threshold = learning['threshold']
    if not _slope(threshold, MAX_THRESHOLD):
        raise ValueError('invalid_learning')
    model = LearningModel()
    # A learned threshold needs a minimum data basis. Without it, fall back to
    # the default instead of trusting a value from another installation.
    if len(samples) < model.min_samples:
        threshold = model.threshold
    threshold = min(max(float(threshold), MIN_THRESHOLD), MAX_THRESHOLD)

    last_event = _aware(learning['last_event'], 'learning')
    if last_event is not None and last_event.date() > today:
        last_event = None

    return {
        'settings': settings,
        'learning': {
            'days': history.days,
            'learning_samples': [float(value) for value in samples],
            'threshold': threshold,
            'last_event': last_event.isoformat() if last_event else None,
        },
    }
