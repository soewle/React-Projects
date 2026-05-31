const dummyApiResponse: Record<string, boolean> = {
  showLightAndDarkMode: true,
  showTicTacToeBoard: true,
  showRandomColorGenerator: true,
  showAccordian: true,
  showTreeView: true,
  showTabs : true
}
function featureFlagsDataServiceCall() {
  return new Promise((resolve: (result: Record<string, boolean>) => void, reject) => {
    if (dummyApiResponse) setTimeout(() => resolve(dummyApiResponse), 500);
    else reject("Some error occured! Please try again");
  });
}

export default featureFlagsDataServiceCall;