// Counts client-side page changes inside the app. Used by the Back
// button: router.back() only makes sense when the previous history entry
// is a page of this site (not Google, not an empty new tab).
let lastPath: string | null = null;
let pageViews = 0;

export const recordPageView = (path: string) => {
  if (path !== lastPath) {
    lastPath = path;
    pageViews += 1;
  }
};

export const hasInAppHistory = () => pageViews > 1;
