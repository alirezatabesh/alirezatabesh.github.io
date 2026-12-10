(() => {
    const key = 'tabesh-theme';
    let theme = 'dark';
    try {
        const saved = localStorage.getItem(key);
        if (saved === 'light' || saved === 'dark') theme = saved;
    } catch { /* The switch also works when storage is unavailable. */ }
    function apply(value) {
        document.documentElement.dataset.theme = value;
        document.querySelectorAll('[data-theme-choice]').forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.themeChoice === value));
        });
    }
    apply(theme);
    document.addEventListener('DOMContentLoaded', () => {
        apply(theme);
        document.querySelectorAll('[data-theme-choice]').forEach(button => {
            button.addEventListener('click', () => {
                theme = button.dataset.themeChoice;
                apply(theme);
                try { localStorage.setItem(key, theme); } catch { /* Optional persistence. */ }
            });
        });
    });
    window.addEventListener('storage', event => {
        if (event.key === key) {
            theme = event.newValue === 'light' ? 'light' : 'dark';
            apply(theme);
        }
    });
})();
