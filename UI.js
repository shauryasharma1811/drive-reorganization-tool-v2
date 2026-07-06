/**
 * UI.gs
 */

function openDashboard() {

  const html = HtmlService
      .createTemplateFromFile("Dashboard")
      .evaluate()
      .setWidth(1400)
      .setHeight(850);

  SpreadsheetApp.getUi().showModalDialog(
      html,
      "Drive Reorganization Tool v2"
  );

}

function include(filename){

  return HtmlService
    .createHtmlOutputFromFile(filename)
    .getContent();

}

function getDashboardData(){

  return {

    appName:"Drive Reorganization Tool",

    version:"2.0",

    user:Session.getActiveUser().getEmail(),

    stats:{

      files:0,

      folders:0,

      storage:"0 GB",

      duplicates:0,

      empty:0

    }

  };

}