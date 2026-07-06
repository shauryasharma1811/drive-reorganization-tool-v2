/**
 * Drive Reorganization Tool v2
 * Code.gs
 */

function onOpen() {

  SpreadsheetApp.getUi()
    .createMenu("🗂 Drive Reorganization Tool")
    .addItem("🚀 Open Dashboard", "openDashboard")
    .addSeparator()
    .addItem("⚙ Initialize", "initialize")
    .addToUi();

}

function initialize() {

  SpreadsheetApp.getUi().alert(
    "Drive Reorganization Tool v2\n\nInitialization coming in Package 2."
  );

}