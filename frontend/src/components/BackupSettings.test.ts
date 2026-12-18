import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import BackupSettings from './BackupSettings.vue'
import { entry } from '../test/fixtures'

const backup = {
  format: 'warmwasser_zirkulation.backup', version: 1, exported_at: '2026-12-18T12:00:00+00:00',
  settings: { mode: 'active', schedule: {}, vacation_active: false, vacation_windows: [], runtime_seconds: 120, max_starts: 6 },
  learning: { days: { '2026-12-17': {}, '2026-12-16': {} }, learning_samples: [0.3, 0.4, 0.5], threshold: 0.2, last_event: null },
}

async function choose(wrapper: ReturnType<typeof mount>, content: string, name = 'sicherung.json') {
  const input = wrapper.get('input[type=file]')
  Object.defineProperty(input.element, 'files', { value: [new File([content], name, { type: 'application/json' })], configurable: true })
  await input.trigger('change')
  await flushPromises()
}

describe('backup settings', () => {
  let click: ReturnType<typeof vi.spyOn>
  beforeEach(() => {
    URL.createObjectURL = vi.fn(() => 'blob:synthetic')
    URL.revokeObjectURL = vi.fn()
    click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined)
  })
  afterEach(() => { click.mockRestore() })

  it('explains what a backup contains and that devices are not transferred', () => {
    const wrapper = mount(BackupSettings, { props: { entry: entry(), exportBackup: vi.fn(), importBackup: vi.fn() } })
    expect(wrapper.text()).toContain('Freigabezeiten, Betriebsgrenzen und Lerndaten')
    expect(wrapper.text()).toContain('Nicht enthalten sind Sensoren, Pumpe, Region und Tageszähler')
    expect(wrapper.find('[role=group]').exists()).toBe(false)
  })

  it('downloads the exported backup of the selected system as JSON', async () => {
    const exportBackup = vi.fn().mockResolvedValue(backup)
    const wrapper = mount(BackupSettings, { props: { entry: entry(), exportBackup, importBackup: vi.fn() } })
    await wrapper.get('button').trigger('click'); await flushPromises()
    expect(exportBackup).toHaveBeenCalledExactlyOnceWith('synthetic-entry')
    const blob = (URL.createObjectURL as ReturnType<typeof vi.fn>).mock.calls[0][0] as Blob
    expect(JSON.parse(await blob.text())).toEqual(backup)
    expect(click).toHaveBeenCalledTimes(1)
    expect((click.mock.contexts[0] as HTMLAnchorElement).download).toMatch(/^warmwasser-zirkulation-sicherung-\d{4}-\d{2}-\d{2}\.json$/)
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:synthetic')
    expect(wrapper.get('[role=status]').text()).toContain('Sicherung erstellt')
  })

  it('shows a safe export error without private details', async () => {
    const exportBackup = vi.fn().mockRejectedValue(new Error('private payload'))
    const wrapper = mount(BackupSettings, { props: { entry: entry(), exportBackup, importBackup: vi.fn() } })
    await wrapper.get('button').trigger('click'); await flushPromises()
    expect(wrapper.get('[role=alert]').text()).toContain('konnte nicht erstellt werden')
    expect(wrapper.text()).not.toContain('private payload')
    expect(click).not.toHaveBeenCalled()
  })

  it('imports only after confirmation, warns about monitoring and blocks duplicate requests', async () => {
    let finish!: () => void
    const importBackup = vi.fn(() => new Promise<void>(resolve => { finish = resolve }))
    const wrapper = mount(BackupSettings, { attachTo: document.body, props: { entry: entry(), exportBackup: vi.fn(), importBackup } })
    await choose(wrapper, JSON.stringify(backup))
    const group = wrapper.get('[role=group]')
    expect(group.text()).toContain('„sicherung.json“ in „Test-Zirkulation“')
    expect(group.text()).toContain('2 Tagesprofile · 3 Lernproben')
    expect(group.text()).toContain('wechselt die Steuerung auf „Nur Monitoring“')
    expect(document.activeElement).toBe(group.get('.secondary-button').element)
    expect(importBackup).not.toHaveBeenCalled()
    await group.get('.primary-button').trigger('click')
    expect(importBackup).toHaveBeenCalledExactlyOnceWith('synthetic-entry', backup)
    expect(wrapper.get('.primary-button').text()).toContain('Wird übernommen')
    await wrapper.get('.primary-button').trigger('click')
    expect(importBackup).toHaveBeenCalledTimes(1)
    finish(); await flushPromises()
    expect(wrapper.find('[role=group]').exists()).toBe(false)
    expect(wrapper.get('[role=status]').text()).toContain('Nur Monitoring')
    wrapper.unmount()
  })

  it('cancels a selected backup without importing it', async () => {
    const importBackup = vi.fn()
    const wrapper = mount(BackupSettings, { props: { entry: entry(), exportBackup: vi.fn(), importBackup } })
    await choose(wrapper, JSON.stringify(backup))
    await wrapper.get('[role=group] .secondary-button').trigger('click')
    expect(wrapper.find('[role=group]').exists()).toBe(false)
    expect(importBackup).not.toHaveBeenCalled()
  })

  it.each([
    ['kein json', 'konnte nicht gelesen werden'],
    [JSON.stringify({ format: 'other' }), 'keine Sicherung der Warmwasser-Zirkulation'],
    ['null', 'keine Sicherung der Warmwasser-Zirkulation'],
  ])('rejects unusable files before contacting Home Assistant', async (content, text) => {
    const importBackup = vi.fn()
    const wrapper = mount(BackupSettings, { props: { entry: entry(), exportBackup: vi.fn(), importBackup } })
    await choose(wrapper, content)
    expect(wrapper.get('[role=alert]').text()).toContain(text)
    expect(wrapper.find('[role=group]').exists()).toBe(false)
    expect(importBackup).not.toHaveBeenCalled()
  })

  it('rejects oversized files', async () => {
    const wrapper = mount(BackupSettings, { props: { entry: entry(), exportBackup: vi.fn(), importBackup: vi.fn() } })
    await choose(wrapper, 'x'.repeat(2 * 1024 * 1024 + 1))
    expect(wrapper.get('[role=alert]').text()).toContain('zu groß')
  })

  it.each([
    ['invalid_backup', 'ungültige Werte'],
    ['import_busy', 'Bitte kurz warten'],
    ['import_failed', 'Verbindung und Administratorrechte prüfen'],
  ])('reports a rejected import (%s) and keeps existing data', async (code, text) => {
    const importBackup = vi.fn().mockRejectedValueOnce({ code, message: 'private payload' }).mockResolvedValueOnce(undefined)
    const wrapper = mount(BackupSettings, { props: { entry: entry(), exportBackup: vi.fn(), importBackup } })
    await choose(wrapper, JSON.stringify(backup))
    await wrapper.get('.primary-button').trigger('click'); await flushPromises()
    expect(wrapper.get('[role=alert]').text()).toContain(text)
    expect(wrapper.text()).not.toContain('private payload')
    expect(wrapper.find('[role=group]').exists()).toBe(true)
    await wrapper.get('.primary-button').trigger('click'); await flushPromises()
    expect(wrapper.find('[role=alert]').exists()).toBe(false)
    expect(importBackup).toHaveBeenCalledTimes(2)
  })

  it('pauses export and import while disconnected or with unsaved changes', async () => {
    const exportBackup = vi.fn(), importBackup = vi.fn()
    const wrapper = mount(BackupSettings, { props: { entry: entry(), exportBackup, importBackup, disabled: true } })
    expect(wrapper.get('[role=status]').text()).toContain('pausiert')
    for (const button of wrapper.findAll('button')) expect(button.attributes('disabled')).toBeDefined()
    await wrapper.findAll('button')[0].trigger('click')
    expect(exportBackup).not.toHaveBeenCalled()
  })
})
