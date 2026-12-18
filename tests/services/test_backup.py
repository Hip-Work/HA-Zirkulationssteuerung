"""Portable backups: validation, bounds and privacy without a HA runtime."""
from copy import deepcopy
from datetime import date, datetime, timedelta, timezone
import json

import pytest

from custom_components.warmwasser_zirkulation.app.schemas.backup import (
    BACKUP_FORMAT, BACKUP_VERSION, MAX_THRESHOLD, build_backup, parse_backup,
)
from custom_components.warmwasser_zirkulation.app.schemas.control import default_schedule

TODAY = date(2026, 12, 18)
NOW = datetime(2026, 12, 18, 12, tzinfo=timezone.utc)


def settings(mode='active'):
    schedule = default_schedule()
    schedule['mon'] = [{'start': '06:00', 'end': '08:00'}]
    return {'mode': mode, 'schedule': schedule, 'vacation_active': False, 'vacation_windows': []}


def day():
    return {'coverage': [900] * 48, 'events': [False] * 47 + [True], 'minutes': [None] * 47 + [4]}


def observations(**changes):
    data = {'schema_version': 3, 'days': {'2026-12-17': day()}, 'learning_samples': [.3] * 12,
            'threshold': .2, 'last_event': '2026-12-17T23:34:00+01:00',
            'history_entities': ['sensor.private_flow', 'switch.private_pump', 'Europe/Berlin'],
            'history_import': {'state': 'complete', 'days': 28, 'events': 3, 'assumed_pump_off': False,
                               'until': None, 'last_event': None},
            'history_import_suppressed': False}
    return {**data, **changes}


def backup(**learning):
    result = build_backup(settings(), 300, 4, observations(), NOW)
    result['learning'].update(learning)
    return result


def test_round_trip_keeps_settings_and_learning_but_no_entities_or_counters():
    exported = build_backup(settings(), 300, 4, observations(), NOW)
    text = json.dumps(exported)
    assert 'private' not in text and 'history_import' not in text
    assert exported['format'] == BACKUP_FORMAT and exported['version'] == BACKUP_VERSION
    parsed = parse_backup(json.loads(text), TODAY)
    assert parsed['settings']['schedule']['mon'] == [{'start': '06:00', 'end': '08:00'}]
    assert parsed['settings']['runtime_seconds'] == 300 and parsed['settings']['max_starts'] == 4
    assert parsed['learning']['days'] == {'2026-12-17': day()}
    assert parsed['learning']['learning_samples'] == [.3] * 12
    assert parsed['learning']['threshold'] == .2
    assert parsed['learning']['last_event'] == '2026-12-17T23:34:00+01:00'


def test_export_needs_aware_time_and_valid_settings():
    with pytest.raises(ValueError):
        build_backup(settings(), 300, 4, observations(), NOW.replace(tzinfo=None))
    with pytest.raises(ValueError):
        build_backup(settings(), 0, 4, observations(), NOW)


def test_threshold_without_minimum_data_basis_falls_back_to_default():
    parsed = parse_backup(backup(learning_samples=[.3] * 11, threshold=3.0), TODAY)
    assert parsed['learning']['threshold'] == .12


def test_threshold_and_samples_at_their_limits():
    assert parse_backup(backup(threshold=MAX_THRESHOLD), TODAY)['learning']['threshold'] == MAX_THRESHOLD
    # Below the detector minimum a threshold has no effect; it is stored as the minimum.
    assert parse_backup(backup(threshold=.01), TODAY)['learning']['threshold'] == .12
    assert len(parse_backup(backup(learning_samples=[.3] * 512), TODAY)['learning']['learning_samples']) == 512
    assert parse_backup(backup(learning_samples=[]), TODAY)['learning']['learning_samples'] == []


@pytest.mark.parametrize('learning', [
    {'threshold': MAX_THRESHOLD + .01}, {'threshold': 0}, {'threshold': float('nan')}, {'threshold': True},
    {'threshold': '0.2'}, {'learning_samples': [.3] * 513}, {'learning_samples': [.3, -1]},
    {'learning_samples': [float('inf')]}, {'learning_samples': [721]}, {'learning_samples': 'x'},
    {'days': {'2026-12-17': {'coverage': [0] * 47, 'events': [False] * 48}}},
    {'days': {'2026-12-17': None}}, {'days': {'not-a-date': day()}}, {'days': []},
    {'days': {'2026-12-17': {**day(), 'events': [1] * 48}}},
    {'last_event': '2026-12-17T10:00:00'}, {'last_event': 'gestern'}, {'last_event': 5},
])
def test_malformed_learning_data_is_rejected(learning):
    with pytest.raises(ValueError):
        parse_backup(backup(**learning), TODAY)


@pytest.mark.parametrize('change', [
    lambda b: b.update(format='other'), lambda b: b.update(version=2), lambda b: b.update(version='1'),
    lambda b: b.update(version=True), lambda b: b.update(extra=1), lambda b: b.pop('learning'),
    lambda b: b.update(exported_at='2026-12-18'), lambda b: b['settings'].pop('runtime_seconds'),
    lambda b: b['settings'].update(max_starts=101), lambda b: b['settings'].update(mode='turbo'),
    lambda b: b['settings']['schedule'].update(mon=[{'start': '08:00', 'end': '06:00'}]),
    lambda b: b['learning'].update(unknown=1), lambda b: b.update(settings=[]),
])
def test_malformed_envelope_and_settings_are_rejected(change):
    payload = backup()
    change(payload)
    with pytest.raises(ValueError):
        parse_backup(payload, TODAY)


@pytest.mark.parametrize('payload', [None, [], 'backup', 1])
def test_non_objects_are_rejected(payload):
    with pytest.raises(ValueError):
        parse_backup(payload, TODAY)


def test_old_and_future_days_are_pruned_and_future_events_dropped():
    old = (TODAY - timedelta(days=200)).isoformat()
    future = (TODAY + timedelta(days=1)).isoformat()
    payload = backup(days={old: day(), future: day(), '2026-12-17': day()},
                     last_event=(NOW + timedelta(days=3)).isoformat())
    parsed = parse_backup(payload, TODAY)
    assert set(parsed['learning']['days']) == {'2026-12-17'}
    assert parsed['learning']['last_event'] is None


def test_parsing_does_not_modify_the_input():
    payload = backup()
    original = deepcopy(payload)
    parse_backup(payload, TODAY)
    assert payload == original
