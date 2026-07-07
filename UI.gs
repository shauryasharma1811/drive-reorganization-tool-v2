function openDashboard() {

  const html = HtmlService
      .createTemplateFromFile("Dashboard")
      .evaluate()
      .setTitle("Drive Reorganization Tool")
      .setWidth(1400)
      .setHeight(850);

  SpreadsheetApp
      .getUi()
      .showModalDialog(
          html,
          "Drive Reorganization Tool"
      );

}

function include(filename){

  return HtmlService
      .createHtmlOutputFromFile(filename)
      .getContent();

}