// The copy page button's plugin looks at a new page before it is drawn, so after a
// click from page to page the button was often missing. Its resize handler looks again.
export function onRouteDidUpdate({ location, previousLocation }) {
  if (previousLocation && previousLocation.pathname !== location.pathname) {
    window.dispatchEvent(new Event('resize'));
  }
}
