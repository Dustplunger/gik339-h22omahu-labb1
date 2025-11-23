/*console.log("NUmber of cows:", Cow);*/
{
    let Chicken = 20;
    let Cow = 15;
    let Sheep = 12;
    console.log("Number of chickens:", Chicken);
}
/*console.log("Number of sheep:", Sheep);*/
/*console.log("Price of french fries:", French_fries);*/
{
    const French_fries = 10;
    const Onion_rings = 12;
    const Ice_cream = 22;
    console.log("Price of onion rings:" , Onion_rings);
}
/* console.log("Price of ice cream:", Ice_cream); */
console.log("Price of wheat per ton:", Wheat); 
{
    var Wheat = 150;
    var Barley = 100;
    var Canola  = 210; 
    console.log("Price of barley per ton:", Barley);

}
console.log("Price of canola per ton:", Canola);

/* 1) let och const variabler kan inte nås utanför block medan var kan nås utanför block */
/* 2) console.log() som var innan och efter let och const block ursakade en crash medan consle.log() som var inom block fungerade som de ska.
När det gäller blocket med (var) variabler så fungerade console.log() på alla ställen, men den consle.log() som är innan blocket kunde inte få värdet som var tillsatt variablen. */
console.log('3' == 3);

console.log('3' === 3);

console.log(NaN === NaN);

console.log(null == undefined);

console.log(null === undefined);

let value; 

let result = value ? "Truthy" : "Falsy";
console.log("undefinde is:", result); 

/* 1) På den första '3' == 3 är ture för att == är en lös jämförense som jämför värden omvandlar '3' en string till ett tal 3. 
Den andra jämförelsen 3 === 3 är false pga att === är en stikt jämförelse som jämför både värden och typ men konverterar inte '3' till ett tal.
Den tredie jämförelsen NaN === NaN är false eftersom NaN är inte lika med sig själv.
Den fjärde jämförelsen null == undefined är ture för att både saknar värde
Den femte jämförelsen null === undefined är false för att då är olika typer. */

/* 2) När ett uttryck står för sig själv i en tenerary operator eller en if sats så kommer den att omvandlas till en boolean som är antigen truthy eller falsy. */

/* 3) Nan representerar ett ogiltigt numeriskt resultat, undefined är en odefenierad värde till exempel i odeklarerade variabler, null representerar avsaknad av värde med avsikt */


let name = "Max";
console.log(name);

const greet = (name) => {
    console.log(name);
    return "Hej " + name;
};

console.log(greet("Omar"));

console.log(name);

/* 1) Funktionsdeklaration: Kan anropas innan den står i koden. Funktionsuttryck: Kan inte anropas innan raden där den definieras och kan inte lagars i en variabel. Arrowfunktion: Kan inte anropas innan definitionen. */

/* 2) Man bör tänka på vilken metod man använder vid anropning av en funktion för att funktionsuttryck och arrowfunktion kan inte anropas innan funktionen skapas medan funktionsdeklaration kan.*/

/* 3) Om den golbala variabeln ändras så kommer alla platser utanför funktionen att visa den nya versionen. Om parametern ändras så kommer det som finns inom funktionen att ändras inte det som är utanför. */

/* 4) En parameter är namnet i funktionsdefenition, ett argument är den faktiska värdet som skickas in, en variabel är ett namn som pekar på ett värde i programmet.  */