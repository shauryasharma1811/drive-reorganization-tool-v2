/**
 * Drive Reorganization Tool v2
 * Main Entry Point
 * Version 2.0.0
 */

const APP_NAME = "Drive Reorganization Tool";
const APP_VERSION = "2.0.0";

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("🗂 Drive Tool")
    .addItem("Open Dashboard", "openDashboard")
    .addSeparator()
    .addItem("About", "showAbout")
    .addToUi();
}

function showAbout() {
  SpreadsheetApp.getUi().alert(
    APP_NAME,
    `Version ${APP_VERSION}

Modern UI Prototype

Built with Google Apps Script`,
    SpreadsheetApp.getUi().ButtonSet.OK,
  );
}
function getDashboardData() {
  return {
    user: Session.getActiveUser().getEmail(),
    stats: {
      files: 0,
      folders: 0,
      storage: "0 GB",
      duplicates: 0,
    },
  };
}

function dummyScan() {
  Utilities.sleep(1000);

  return true;
}
