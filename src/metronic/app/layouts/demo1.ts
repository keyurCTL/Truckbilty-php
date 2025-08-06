import { KTDom, KTMenu, KTToggle } from "../../core";

class KTLayout {
  // Declare static properties
  static sidebarEl: HTMLElement | null = null;
  static sidebarWrapperEl: HTMLElement | null = null;
  static headerEl: HTMLElement | null = null;
  static sidebarToggleEl: HTMLElement | null = null;

  static _isSidebarCollapse() {
    return document.body.classList.contains('sidebar-collapse');
  }

  static _handleMegaMenu() {
    const megamenuEl: HTMLElement | null = document.querySelector('#megamenu');
    if (!megamenuEl) return;

    const menu = KTMenu.getInstance(megamenuEl);
    menu.disable();

    setTimeout(() => {
      menu.enable();
    }, 500);
  }

  static _handleSidebar() {
    if (!this.sidebarToggleEl) return;

    const sidebarToggle = KTToggle.getInstance(this.sidebarToggleEl);
    sidebarToggle?.on('toggle', () => {
      if (this.sidebarEl) {
        this.sidebarEl.classList.add('animating');

        this._handleMegaMenu();

        KTDom.transitionEnd(this.sidebarEl, () => {
          this.sidebarEl?.classList.remove('animating');
        });
      }
    });
  }

  static _handleSidebarMenu() {
    const menuEl = document.querySelector('#sidebar_menu');
    const scrollableEl: HTMLElement | null = document.querySelector('#sidebar_scrollable');
    const menuActiveItemEl: HTMLElement | null = menuEl?.querySelector(".menu-item.active");

    if (!menuActiveItemEl || !scrollableEl || KTDom.isVisibleInParent(menuActiveItemEl, scrollableEl)) {
      return;
    }

    scrollableEl.scroll({
      top: KTDom.getRelativeTopPosition(menuActiveItemEl, scrollableEl) - 100,
      behavior: 'instant'
    });
  }

  static init() {
    this.sidebarEl = document.querySelector('#sidebar');
    this.sidebarWrapperEl = document.querySelector('#sidebar_wrapper');
    this.headerEl = document.querySelector('#header');
    this.sidebarToggleEl = document.querySelector('#sidebar_toggle');

    if (this.sidebarEl && this.sidebarToggleEl) {
      this._handleSidebar();
      this._handleSidebarMenu();
    }
  }

  static isSidebarCollapse() {
    return this._isSidebarCollapse();
  }
}

KTDom.ready(() => {
  KTLayout.init();
});

export default KTLayout;
