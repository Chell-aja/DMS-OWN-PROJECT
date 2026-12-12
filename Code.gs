
/**
 * OWN CONVECTION
 * BUSINESS PERFORMANCE SYSTEM
 * MAIN APPLICATION
 */

function doGet() {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('OWN CONVECTION | Business Performance')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Include HTML components
 * Untuk memanggil CSS dan JavaScript
 */
function include(filename) {
  return HtmlService
    .createHtmlOutputFromFile(filename)
    .getContent();
}
