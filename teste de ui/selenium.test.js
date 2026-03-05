const { Builder, By, Browser, until } = require('selenium-webdriver');

async function testarDashboard() {

    // abre o navegador
    let driver = await new Builder().forBrowser(Browser.CHROME).build();

    try {

        // 1 - abrir o site
        await driver.get("http://localhost:8100/dashboard");

        console.log("Dashboard aberta com sucesso");

        // esperar a página carregar
        await driver.sleep(2000);

        // 2 - selecionar data no calendário
        let calendario = await driver.findElement(By.css("ion-datetime"));
        await calendario.click();

        console.log("Calendário encontrado");

        await driver.sleep(2000);

        // 3 - clicar no botão buscar dados
        let botaoBuscar = await driver.findElement(By.xpath("//ion-button[contains(text(),'Buscar')]"));
        await botaoBuscar.click();

        console.log("Botão Buscar dados clicado");

        await driver.sleep(2000);

        // 4 - verificar se os indicadores aparecem

        let volume = await driver.findElement(By.xpath("//*[contains(text(),'Volume de Água')]"));
        console.log("Indicador de Volume encontrado");

        let turbidez = await driver.findElement(By.xpath("//*[contains(text(),'Turbidez')]"));
        console.log("Indicador de Turbidez encontrado");

        let qualidade = await driver.findElement(By.xpath("//*[contains(text(),'Qualidade da Água')]"));
        console.log("Indicador de Qualidade da Água encontrado");

        console.log("Teste da dashboard executado com sucesso");

    } catch (erro) {

        console.log("Erro no teste:", erro);

    } finally {

        await driver.sleep(3000);

        // fechar navegador
        await driver.quit();

    }

}

testarDashboard();