import { html, LitElement } from 'lit';
import { PageController } from '@open-cells/page-controller';
import { customElement } from 'lit/decorators.js';

@customElement('about-page')
export class SecondPage extends LitElement {
  pageController = new PageController(this);

  protected createRenderRoot(): HTMLElement | DocumentFragment {
    return this;
  }

  render() {
    return html`
      <h1>This is the About Page</h1>
      <button @click=${() => this.pageController.navigate('home')}>Go to home page</button>
    `;
  }
}
