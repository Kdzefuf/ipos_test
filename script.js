class CustomSelect {
    constructor(element) {
        this.element = element;
        this.trigger = element.querySelector('.custom-select__trigger');
        this.optionsList = element.querySelector('.custom-select__options');
        this.options = element.querySelectorAll('.custom-select__option');
        this.placeholder = element.querySelector('.custom-select__placeholder');
        this.hideFlagInTrigger = element.dataset.hideFlagInTrigger === 'true';

        this.init();
    }

    init() {
        this.trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggle();
        });

        this.options.forEach(option => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();
                this.select(option);
            });
        });

        document.addEventListener('click', (e) => {
            if (!this.element.contains(e.target)) {
                this.close();
            }
        });
    }

    toggle() {
        const isOpen = this.element.classList.contains('is-open');
        if (isOpen) {
            this.close();
        } else {
            this.open();
        }
    }

    open() {
        document.querySelectorAll('.custom-select.is-open').forEach(el => {
            if (el !== this.element) el.classList.remove('is-open');
        });
        this.element.classList.add('is-open');
    }

    close() {
        this.element.classList.remove('is-open');
    }

    select(optionElement) {
        const value = optionElement.dataset.value;

        let selectedContentContainer = this.trigger.querySelector('.custom-select__selected-content');
        if (!selectedContentContainer) {
            selectedContentContainer = document.createElement('div');
            selectedContentContainer.className = 'custom-select__selected-content';

            if (this.placeholder) {
                this.trigger.insertBefore(selectedContentContainer, this.placeholder);
            } else {
                this.trigger.prepend(selectedContentContainer);
            }
        }

        if (this.hideFlagInTrigger) {
            const textElement = optionElement.querySelector('.text');
            if (textElement) {
                selectedContentContainer.innerHTML = `<span class="text">${textElement.textContent}</span>`;
            } else {
                selectedContentContainer.textContent = optionElement.textContent.trim();
            }
        } else {
            selectedContentContainer.innerHTML = optionElement.innerHTML;
        }

        if (this.placeholder) {
            this.placeholder.style.display = 'none';
        }

        this.element.dataset.value = value;

        this.close();

        const event = new CustomEvent('customSelectChange', {
            detail: {
                value: value,
                text: optionElement.innerText.trim(),
                element: optionElement
            }
        });

        this.element.dispatchEvent(event);
    }
}

document.addEventListener('DOMContentLoaded', () => {

    const selectElements = document.querySelectorAll('.custom-select');
    const customSelects = [];

    selectElements.forEach(el => {
        customSelects.push(new CustomSelect(el));
    });

    const select1 = document.getElementById('select-1');
    const pageTitle = document.getElementById('page-title');
    const originalTitleText = pageTitle.innerText;

    if (select1 && pageTitle) {
        select1.addEventListener('customSelectChange', (e) => {
            pageTitle.innerText = `${originalTitleText} ${e.detail.value}`;
        });
    }

    const select2 = document.getElementById('select-2');

    if (select2) {
        select2.addEventListener('customSelectChange', (e) => {
            setTimeout(() => {
                alert(e.detail.text);
            }, 100);
        });
    }
});