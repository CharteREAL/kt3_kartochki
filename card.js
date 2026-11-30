class CardComponent extends HTMLElement {
    connectedCallback() {
        if (this.shadowRoot) return;
        const tpl = document.getElementById("card-tpl");
        if (!tpl) return;
        const root = this.attachShadow({ mode: "open" });
        root.append(tpl.content.cloneNode(true));
    }
}

customElements.define("card-component", CardComponent);
