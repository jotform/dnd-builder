import { renderToStaticMarkup } from 'react-dom/server';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import TextEditor from '../../../components/TextEditor/TextEditor';
import { BuilderProvider } from '../../../contexts/BuilderContext';

jest.mock('../../../components/TextEditor/QuillEditor', () => () => null);

describe('TextEditor display content', () => {
  const innerTextDescriptor = Object.getOwnPropertyDescriptor(window.HTMLElement.prototype, 'innerText');

  beforeAll(() => {
    // jsdom does not implement the innerText used to detect empty rich text.
    Object.defineProperty(window.HTMLElement.prototype, 'innerText', {
      configurable: true,
      get() { return this.textContent; },
    });
  });

  afterAll(() => {
    if (innerTextDescriptor) {
      Object.defineProperty(window.HTMLElement.prototype, 'innerText', innerTextDescriptor);
    } else {
      delete window.HTMLElement.prototype.innerText;
    }
  });

  const renderEditor = (content, placeholder) => {
    const container = document.createElement('div');
    container.innerHTML = renderToStaticMarkup(
      <BuilderProvider>
        <TextEditor
          content={content}
          placeholder={placeholder}
        />
      </BuilderProvider>,
    );
    return container.firstElementChild;
  };

  it.each(['', '<p><br></p>'])('renders translated placeholders as literal text for empty content %s', content => {
    const placeholder = '<img src=x onerror="alert(1)"><svg onload="alert(1)"></svg>Click & edit';
    const editor = renderEditor(content, placeholder);

    expect(editor.textContent).toBe(placeholder);
    expect(editor.querySelector('img, svg')).toBeNull();
    expect(editor.classList.contains('isEmptyTextElement')).toBe(true);
  });

  it('preserves sanitized rich-text formatting for nonempty content', () => {
    const editor = renderEditor('<p><strong>Hello</strong><img src=x onerror="alert(1)"></p>', 'Click to edit');

    expect(editor.querySelector('strong').textContent).toBe('Hello');
    expect(editor.querySelector('[onerror]')).toBeNull();
    expect(editor.textContent).toBe('Hello');
    expect(editor.classList.contains('isEmptyTextElement')).toBe(false);
  });

  it('safely switches between placeholder text and rich HTML on the same mounted editor', () => {
    const container = document.createElement('div');
    const root = createRoot(container);
    const placeholder = '<img src=x onerror="alert(1)">Click & edit';
    const update = (content, label = placeholder) => {
      act(() => {
        root.render(
          <BuilderProvider>
            <TextEditor
              content={content}
              placeholder={label}
            />
          </BuilderProvider>,
        );
      });
    };

    try {
      update('');
      expect(container.textContent).toBe(placeholder);
      expect(container.querySelector('img')).toBeNull();

      update('<p><strong>Hello</strong><img src=x onerror="alert(1)"></p>');
      expect(container.querySelector('strong').textContent).toBe('Hello');
      expect(container.querySelector('[onerror]')).toBeNull();

      update('<p><br></p>');
      expect(container.textContent).toBe(placeholder);
      expect(container.querySelector('img, strong')).toBeNull();

      update('', '<svg onload="alert(1)">Updated translation</svg>');
      expect(container.textContent).toBe('<svg onload="alert(1)">Updated translation</svg>');
      expect(container.querySelector('svg')).toBeNull();
    } finally {
      act(() => root.unmount());
    }
  });
});
