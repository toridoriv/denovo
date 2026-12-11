(function () {
  $(`<div id="preloader"><div id="loader"></div></div>`).appendTo(
    document.body,
  );

  window.addEventListener("load", () => {
    stopLoading();
  });

  const internalization = new Internationalization("es");
  const pageRouter = new PageRouter(internalization);
  const burgerMenu = new BurgerMenu(".burger");

  internalization.applyTranslation();
  burgerMenu.registerEvents();

  $(Internationalization.LANGUAGE_SELECTOR).on(
    "change",
    internalization.translateWebsiteWithSelected.bind(internalization),
  );

  pageRouter.init(globalThis.window);
  pageRouter.goTo(window.location.hash);
  pageRouter.setLocalAnchorHandlers();

  function stopLoading() {
    $("#preloader").hide(1000);
  }
})();
