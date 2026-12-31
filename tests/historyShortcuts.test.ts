import { afterEach, describe, expect, it, vi } from 'vitest';
import FileModal from '@/modal/fileModal';

vi.mock('@/main', () => ({ default: class {} }));

describe('快速选择历史文件', () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each([
    ['asdfghjkl', 'g', 4],
    ['asdfghjkl', 'j', 6],
    ['asdfjklgh', 'g', 7],
    ['asdfjklgh', 'j', 4],
    ['asdfghjkl', '5', 4],
    ['1234567890', '0', 9],
  ] as const)('提示顺序 %s 中按 %s 选择第 %i 项（从零开始）', (hint, key, index) => {
    vi.stubGlobal('MouseEvent', class {});
    const history = Array.from({ length: 10 }, (_, i) => ({ index: i }));
    const selectSuggestion = vi.fn();
    const modal = Object.assign(Object.create(FileModal.prototype), {
      plugin: { settings: { file: {
        quicklySelectHistoryFiles: true,
        quicklySelectHistoryFilesHint: hint,
      } } },
      getEmptyInputSuggestions: () => history,
      selectSuggestion,
    });

    modal.getSuggestions(' ' + key);

    expect(selectSuggestion.mock.calls[0][0]).toBe(history[index]);
  });
});
