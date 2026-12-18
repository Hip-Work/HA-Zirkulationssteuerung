<script setup lang="ts">
import { nextTick, ref } from 'vue'
import UiIcon from './UiIcon.vue'
import type { EntryStatus, ExportBackup, ImportBackup } from '../types'

const props = defineProps<{ entry: EntryStatus; exportBackup?: ExportBackup; importBackup?: ImportBackup; disabled?: boolean }>()
const MAX_FILE_BYTES = 2 * 1024 * 1024
const BACKUP_FORMAT = 'warmwasser_zirkulation.backup'

interface Candidate { name: string; payload: unknown; exportedAt: string | null; days: number; samples: number }
const exporting = ref(false), importing = ref(false)
const candidate = ref<Candidate | null>(null)
const message = ref(''), error = ref('')
const fileInput = ref<HTMLInputElement>(), chooseButton = ref<HTMLButtonElement>(), cancelButton = ref<HTMLButtonElement>()

function clear() { message.value = ''; error.value = '' }

async function download() {
  if (exporting.value || props.disabled || !props.exportBackup) return
  exporting.value = true; clear()
  try {
    const backup = await props.exportBackup(props.entry.entry_id)
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `warmwasser-zirkulation-sicherung-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
    message.value = 'Sicherung erstellt. Bewahre die Datei gut auf: Sie enthält deine Freigabezeiten und Lerndaten, aber keine Geräte.'
  } catch {
    error.value = 'Die Sicherung konnte nicht erstellt werden. Verbindung und Administratorrechte prüfen und erneut versuchen.'
  } finally { exporting.value = false }
}

function choose() { if (!props.disabled && props.importBackup) fileInput.value?.click() }

async function selected(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file) return
  clear(); candidate.value = null
  if (file.size > MAX_FILE_BYTES) { error.value = 'Die Datei ist zu groß für eine Sicherung dieser Integration.'; return }
  let payload: unknown
  try { payload = JSON.parse(await file.text()) } catch { error.value = 'Die Datei konnte nicht gelesen werden. Bitte eine unveränderte JSON-Sicherung wählen.'; return }
  const data = payload as { format?: unknown; exported_at?: unknown; learning?: { days?: unknown; learning_samples?: unknown } }
  if (!data || typeof data !== 'object' || data.format !== BACKUP_FORMAT) {
    error.value = 'Diese Datei ist keine Sicherung der Warmwasser-Zirkulation.'; return
  }
  const days = data.learning?.days, samples = data.learning?.learning_samples
  candidate.value = {
    name: file.name, payload,
    exportedAt: typeof data.exported_at === 'string' ? data.exported_at : null,
    days: days && typeof days === 'object' ? Object.keys(days).length : 0,
    samples: Array.isArray(samples) ? samples.length : 0,
  }
  await nextTick()
  cancelButton.value?.focus()
}

async function cancel() {
  candidate.value = null; clear()
  await nextTick()
  chooseButton.value?.focus()
}

async function restore() {
  if (!candidate.value || importing.value || props.disabled || !props.importBackup) return
  importing.value = true; clear()
  try {
    await props.importBackup(props.entry.entry_id, candidate.value.payload)
    candidate.value = null
    message.value = 'Sicherung übernommen. Die Steuerung steht auf „Nur Monitoring“. Prüfe die Freigabezeiten und schalte die Automatik bei Bedarf wieder ein.'
    await nextTick()
    chooseButton.value?.focus()
  } catch (cause) {
    const code = (cause as { code?: string })?.code
    error.value = code === 'invalid_backup' ? 'Die Sicherung enthält ungültige Werte und wurde nicht übernommen. Deine bisherigen Daten bleiben erhalten.'
      : code === 'import_busy' ? 'Gerade läuft ein Zurücksetzen oder Import. Bitte kurz warten und erneut versuchen.'
      : 'Die Sicherung konnte nicht übernommen werden. Verbindung und Administratorrechte prüfen. Deine bisherigen Daten bleiben erhalten.'
  } finally { importing.value = false }
}

function formatted(value: string | null) {
  const date = value ? new Date(value) : null
  return date && !Number.isNaN(date.getTime()) ? date.toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' }) : 'unbekannt'
}
</script>

<template>
  <section class="backup-settings settings-card surface" aria-label="Sichern und übertragen" :aria-busy="exporting || importing">
    <div class="section-heading"><UiIcon name="download" /><h3>Sichern &amp; Übertragen</h3></div>
    <p class="settings-description">Exportiere Freigabezeiten, Betriebsgrenzen und Lerndaten in eine Datei. Mit ihr startet eine neue Installation direkt mit deinen gelernten Mustern.</p>
    <p class="subtle">Enthalten sind Wochenplan, Urlaubsprofil, Laufzeit, Tageslimit, Tagesprofile der Heatmap, Lernproben und die gelernte Schwelle. Nicht enthalten sind Sensoren, Pumpe, Region und Tageszähler – diese richtest du in der neuen Installation ein.</p>
    <p v-if="disabled" role="status">Sichern und Wiederherstellen sind pausiert, solange die Verbindung unterbrochen ist oder ungespeicherte Änderungen vorliegen.</p>
    <div class="button-group">
      <button type="button" class="secondary-button" :disabled="disabled || exporting || !exportBackup" @click="download"><UiIcon name="download" />{{ exporting ? 'Sicherung wird erstellt …' : 'Sicherung herunterladen' }}</button>
      <button v-if="!candidate" ref="chooseButton" type="button" class="secondary-button" :disabled="disabled || importing || !importBackup" @click="choose"><UiIcon name="upload" />Sicherung importieren …</button>
    </div>
    <input ref="fileInput" class="visually-hidden" type="file" accept="application/json,.json" tabindex="-1" aria-label="Sicherungsdatei auswählen" @input.stop @change.stop="selected">
    <div v-if="candidate" class="import-confirmation" role="group" aria-label="Import bestätigen">
      <p><strong>Sicherung „{{ candidate.name }}“ in „{{ entry.title }}“ übernehmen?</strong></p>
      <p class="subtle">Erstellt {{ formatted(candidate.exportedAt) }} · {{ candidate.days }} Tagesprofile · {{ candidate.samples }} Lernproben</p>
      <p>Freigabezeiten, Grenzen und Lerndaten dieses Systems werden ersetzt. Ein laufender Historienimport wird abgebrochen.</p>
      <p class="calendar-hint">Aus Sicherheitsgründen wechselt die Steuerung auf „Nur Monitoring“. Ein von dieser Integration gestarteter Pumpenlauf wird beendet.</p>
      <div class="button-group">
        <button ref="cancelButton" type="button" class="secondary-button" :disabled="importing" @click="cancel">Abbrechen</button>
        <button type="button" class="primary-button" :disabled="importing || disabled || !importBackup" @click="restore">{{ importing ? 'Wird übernommen …' : 'Sicherung übernehmen' }}</button>
      </div>
    </div>
    <p v-if="message" role="status" class="success-message">{{ message }}</p>
    <p v-if="error" role="alert" class="error-message">{{ error }}</p>
  </section>
</template>

<style scoped>
.button-group { display: flex; flex-wrap: wrap; justify-content: flex-start; gap: 8px; margin-top: 12px; }
.button-group button { flex: 0 1 auto; max-width: 100%; font-size: 15px; }
.import-confirmation { margin-top: 16px; }
</style>
