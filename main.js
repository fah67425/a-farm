let plots = [
    {id: "plot1", crop: null, grown: false},
    {id: "plot2", crop: null, grown: false},
    {id: "plot3", crop: null, grown: false},
    {id: "plot4", crop: null, grown: false},
    {id: "plot5", crop: null, grown: false},
    {id: "plot6", crop: null, grown: false},
    {id: "plot7", crop: null, grown: false},
    {id: "plot8", crop: null, grown: false},
    {id: "plot9", crop: null, grown: false}
];
let plot1 = document.getElementById("plot1");
let plot2 = document.getElementById("plot2");
let plot3 = document.getElementById("plot3");
let plot4 = document.getElementById("plot4");
let plot5 = document.getElementById("plot5");
let plot6 = document.getElementById("plot6");
let plot7 = document.getElementById("plot7");
let plot8 = document.getElementById("plot8");
let plot9 = document.getElementById("plot9");

let plot1watered = false;
let plot2watered = false;
let plot3watered = false;
let plot4watered = false;
let plot5watered = false;
let plot6watered = false;
let plot7watered = false;
let plot8watered = false;
let plot9watered = false;

let plantingmode = false;
let harvestmode = false;
let wateringmode = false;

let harvestreward = 15;
let upgradepurchased = false;

let coins = 50;
let seeds = 5;

let totalcoinearned = 0;
let totalcarrotharvested = 0;
let totalseedpurchased = 0;

let harvestbtn = document.getElementById("harvestbtn");

function plantingandwatering(text) {
    if (plantingmode === true && (seeds <= 0 || plots[Number(text.replace("plot", "")) - 1].crop !== null)) {
        plantingmode = false;
        alert("no seed left to plant!");
        plot1.classList.remove("tr");
        plot2.classList.remove("tr");
        plot3.classList.remove("tr");
        plot4.classList.remove("tr");
        plot5.classList.remove("tr");
        plot6.classList.remove("tr");
        plot7.classList.remove("tr");
        plot8.classList.remove("tr");
        plot9.classList.remove("tr");
        return;
    }


    if (text === "plot1" && plantingmode === true) {
        plots[0].crop = "carrot";
        plot1.textContent = "carrot";
        seeds -= 1;
        updateseed();
    } 
    
    else if (text === "plot2" && plantingmode === true) {
        plots[1].crop = "carrot";
        plot2.textContent = "carrot";
        seeds -= 1;
        updateseed();
    }
    
    else if (text === "plot3" && plantingmode === true) {
        plots[2].crop = "carrot";
        plot3.textContent = "carrot";
        seeds -= 1;
        updateseed();
    } 
    
    else if (text === "plot4" && plantingmode === true) {
        plots[3].crop = "carrot";
        plot4.textContent = "carrot";
        seeds -= 1;
        updateseed();
    } 
    
    else if (text === "plot5" && plantingmode === true) {
        plots[4].crop = "carrot";
        plot5.textContent = "carrot";
        seeds -= 1;
        updateseed();
    } 
    
    else if (text === "plot6" && plantingmode === true) {
        plots[5].crop = "carrot";
        plot6.textContent = "carrot";
        seeds -= 1;
        updateseed();
    } 
    
    else if (text === "plot7" && plantingmode === true) {
        plots[6].crop = "carrot";
        plot7.textContent = "carrot";
        seeds -= 1;
        updateseed();
    } 
    
    else if (text === "plot8" && plantingmode === true) {
        plots[7].crop = "carrot";
        plot8.textContent = "carrot";
        seeds -= 1;
        updateseed();
    } 
    
    else if (text === "plot9" && plantingmode === true) {
        plots[8].crop = "carrot";
        plot9.textContent = "carrot";
        seeds -= 1;
        updateseed();
    }

    plantingmode = false;

    plot1.classList.remove("tr");
    plot2.classList.remove("tr");
    plot3.classList.remove("tr");
    plot4.classList.remove("tr");
    plot5.classList.remove("tr");
    plot6.classList.remove("tr");
    plot7.classList.remove("tr");
    plot8.classList.remove("tr");
    plot9.classList.remove("tr");

    if (plots[0].grown === true && harvestmode === true && text === "plot1") {
        coins += harvestreward;
        totalcoinearned += harvestreward;
        totalcarrotharvested += 1;
        updatestatistic();
        plots[0].crop = null;
        plots[0].grown = false;
        plot1watered = false;
        plot1.textContent = "harvested!";
        updatecoins(harvestreward);
        setTimeout(function() {
            plot1.textContent = "empty plot";
        }, 1500); 
    }

    else if (plots[1].grown === true && harvestmode === true && text === "plot2") {
        coins += harvestreward;
        totalcoinearned += harvestreward;
        totalcarrotharvested += 1;
        updatestatistic();
        plots[1].crop = null;
        plots[1].grown = false;
        plot2watered = false;
        plot2.textContent = "harvested!";
        updatecoins(harvestreward);
        setTimeout(function() {
            plot2.textContent = "empty plot";  
        }, 1500);
    }

    else if (plots[2].grown === true && harvestmode === true && text === "plot3") {
        coins += harvestreward;
        totalcoinearned += harvestreward;
        totalcarrotharvested += 1;
        updatestatistic();
        plots[2].crop = null;
        plots[2].grown = false;
        plot3watered = false;
        plot3.textContent = "harvested!";
        updatecoins(harvestreward);
        setTimeout(function() {
            plot3.textContent = "empty plot";
        }, 1500);
    }

    else if (plots[3].grown === true && harvestmode === true && text === "plot4") {
        coins += harvestreward;
        totalcoinearned += harvestreward;
        totalcarrotharvested += 1;
        updatestatistic();
        plots[3].crop = null;
        plots[3].grown = false;
        plot4watered = false;
        plot4.textContent = "harvested!";    
        updatecoins(harvestreward);
        setTimeout(function() {
            plot4.textContent = "empty plot";
        }, 1500);                          
    }

    else if (plots[4].grown === true && harvestmode === true && text === "plot5") {
        coins += harvestreward;
        totalcoinearned += harvestreward;
        totalcarrotharvested += 1;
        updatestatistic();
        plots[4].crop = null;
        plots[4].grown = false;
        plot5watered = false;
        plot5.textContent = "harvested!";
        updatecoins(harvestreward);
        setTimeout(function() {
            plot5.textContent = "empty plot";
        }, 1500);
    }

    else if (plots[5].grown === true && harvestmode === true && text === "plot6") {
        coins += harvestreward;
        totalcoinearned += harvestreward;
        totalcarrotharvested += 1;
        updatestatistic();
        plots[5].crop = null;
        plots[5].grown = false;
        plot6watered = false;
        plot6.textContent = "harvested!";
        updatecoins(harvestreward);
        setTimeout(function() {
            plot6.textContent = "empty plot";
        }, 1500);
    }

    else if (plots[6].grown === true && harvestmode === true && text === "plot7") {
        coins += harvestreward;
        totalcoinearned += harvestreward;
        totalcarrotharvested += 1;
        updatestatistic();
        plots[6].crop = null;
        plots[6].grown = false;
        plot7watered = false;
        plot7.textContent = "harvested!";
        updatecoins(harvestreward);
        setTimeout(function() {
            plot7.textContent = "empty plot";
        }, 1500);
    }

    else if (plots[7].grown === true && harvestmode === true && text === "plot8") {
        coins += harvestreward;
        totalcoinearned += harvestreward;
        totalcarrotharvested += 1;
        updatestatistic();
        plots[7].crop = null;
        plots[7].grown = false;
        plot8watered = false;
        plot8.textContent = "harvested!";
        updatecoins(harvestreward);
        setTimeout(function() {
            plot8.textContent = "empty plot";
        }, 1500); 
    }

    else if (plots[8].grown === true && harvestmode === true && text === "plot9") {
        coins += harvestreward;
        totalcoinearned += harvestreward;
        totalcarrotharvested += 1;
        updatestatistic();
        plots[8].crop = null;
        plots[8].grown = false;
        plot9watered = false;
        plot9.textContent = "harvested!";
        updatecoins(harvestreward);
        setTimeout(function() {
            plot9.textContent = "empty plot";
        }, 1500);
    }

    else if (plots.grown !== true && harvestmode === true) {
        alert("your crop hasnt grow yet!");
    }

    harvestmode = false;

    plot1.classList.remove("tr");
    plot2.classList.remove("tr");
    plot3.classList.remove("tr");
    plot4.classList.remove("tr");
    plot5.classList.remove("tr");
    plot6.classList.remove("tr");
    plot7.classList.remove("tr");
    plot8.classList.remove("tr");
    plot9.classList.remove("tr");

    if (plots[0].crop === "carrot" && wateringmode === true && text === "plot1") {
        if (plot1watered === true) {
            wateringmode = false;
            return;
        }

        plot1.textContent += " (watered)";
        growcrop(1);
        plot1watered = true;
    }
    
    else if (plots[1].crop === "carrot" && wateringmode === true && text === "plot2") {
        if (plot2watered === true) {
            wateringmode = false;
            return;
        }

        plot2.textContent += " (watered)";
        growcrop(2);
        plot2watered = true;
    }

    else if (plots[2].crop === "carrot" && wateringmode === true && text === "plot3") {
        if (plot3watered === true) {
            wateringmode = false;
            return;
        }

        plot3.textContent += " (watered)";
        growcrop(3);
        plot3watered = true;
    }

    else if (plots[3].crop === "carrot" && wateringmode === true && text === "plot4") {
        if (plot4watered === true) {
            wateringmode = false;
            return;
        }

        plot4.textContent += " (watered)";
        growcrop(4);
        plot4watered = true;
    }

    else if (plots[4].crop === "carrot" && wateringmode === true && text === "plot5") {
        if (plot5watered === true) {
            wateringmode = false;
            return;
        }

        plot5.textContent += " (watered)";
        growcrop(5);
        plot5watered = true;
    }

    else if (plots[5].crop === "carrot" && wateringmode === true && text === "plot6") {
        if (plot6watered === true) {
            wateringmode = false;
            return;
        }

        plot6.textContent += " (watered)";
        growcrop(6);
        plot6watered = true;
    }

    else if (plots[6].crop === "carrot" && wateringmode === true && text === "plot7") {
        if (plot7watered === true) {
            wateringmode = false;
            return;
        }
        
        plot7.textContent += " (watered)";
        growcrop(7);
        plot7watered = true;
    }

    else if (plots[7].crop === "carrot" && wateringmode === true && text === "plot8") {
        if (plot8watered === true) {
            wateringmode = false;
            return;
        }

        plot8.textContent += " (watered)";
        growcrop(8)
        plot8watered = true;
    }

    else if (plots[8].crop === "carrot" && wateringmode === true && text === "plot9") {
        if (plot9watered === true) {
            wateringmode = false;
            return;
        }

        plot9.textContent += " (watered)";
        growcrop(9);
        plot9watered = true;
    }

    else if (plots.crop !== "carrot" && wateringmode === true) {
        alert("plant first!");
        wateringmode = false;

    }
    
    else {
        wateringmode = false;
        return;
    }

    wateringmode = false;
    plot1.classList.remove("tr");
    plot2.classList.remove("tr");
    plot3.classList.remove("tr");
    plot4.classList.remove("tr");
    plot5.classList.remove("tr");
    plot6.classList.remove("tr");
    plot7.classList.remove("tr");
    plot8.classList.remove("tr");
    plot9.classList.remove("tr");
}

function plantbtn() {
    plantingmode = true;
    wateringmode = false;
    harvestmode = false;
    plot1.classList.add("tr");
    plot2.classList.add("tr");
    plot3.classList.add("tr");
    plot4.classList.add("tr");
    plot5.classList.add("tr");
    plot6.classList.add("tr");
    plot7.classList.add("tr");
    plot8.classList.add("tr");
    plot9.classList.add("tr");
}

function water() {
    wateringmode = true;
    plantingmode = false;
    harvestmode = false;
    if (plots[0].crop === "carrot")  plot1.classList.add("tr");
    if (plots[1].crop === "carrot")  plot2.classList.add("tr"); 
    if (plots[2].crop === "carrot")  plot3.classList.add("tr");
    if (plots[3].crop === "carrot")  plot4.classList.add("tr");
    if (plots[4].crop === "carrot")  plot5.classList.add("tr");
    if (plots[5].crop === "carrot")  plot6.classList.add("tr");
    if (plots[6].crop === "carrot")  plot7.classList.add("tr");
    if (plots[7].crop === "carrot")  plot8.classList.add("tr");
    if (plots[8].crop === "carrot")  plot9.classList.add("tr");
}

function growcrop(plotnumber) {
    let plot = plots[plotnumber -1];

    setTimeout(function() {
        if (plot.crop === null) return;
        plot.grown = true;
        document.getElementById("plot" + plotnumber).textContent = "grown carrot. ready to harvest!";
        
        //alert("your crop has grown, go harvest it!");
    }, 3000);

    setTimeout(function() {
        if (plot.crop === null) return;
        alert("your crop has grown, go harvest it!");
    }, 3050);
}

function harvest() {
    harvestmode = true;
    plantingmode = false;
    wateringmode = false;
    if (plots[0].grown === true) plot1.classList.add("tr");
    if (plots[1].grown === true) plot2.classList.add("tr");
    if (plots[2].grown === true) plot3.classList.add("tr");
    if (plots[3].grown === true) plot4.classList.add("tr");
    if (plots[4].grown === true) plot5.classList.add("tr");
    if (plots[5].grown === true) plot6.classList.add("tr");
    if (plots[6].grown === true) plot7.classList.add("tr");
    if (plots[7].grown === true) plot8.classList.add("tr");
    if (plots[8].grown === true) plot9.classList.add("tr");
}

function updatecoins(total) {
    document.getElementById("coins").textContent = coins;
    document.getElementById("message").textContent = "+" + total + " coins";
    document.getElementById("message").style.display = "block";
    setTimeout(function() {
        document.getElementById("message").style.display = "none";
    }, 1700);
}

function updatecoin2() {
    document.getElementById("coins").textContent = coins;
}

function openshop() {
    document.getElementById("shop").style.display = "block";
}

function closeshop() {
    document.getElementById("shop").style.display = "none";
}

function updateseed() {
    if (seeds < 0) {
        seeds = 0;
        plantingmode = false;
        return;
    }

    document.getElementById("seeds").textContent = seeds;
}

function buyseed() {
    if (coins < 10) {
        alert("not enough coins, keep planting!");
        return;
    }

    coins -= 10;
    seeds += 1;
    totalseedpurchased += 1;
    updatecoin2();
    updateseed();
    updatestatistic();
    alert("you earned 1 seed!");
    document.getElementById("message").textContent = "+1 seed";
    document.getElementById("message").style.display = "block";
    setTimeout(function() {
        document.getElementById("message").style.display = "none";
    }, 1700);
}

function buyupgrade() {
    if (coins < 80) {
        alert("not enough coin, keep planting!");
        return;
    }

    coins -= 80;
    upgradepurchased = true;
    harvestreward = 30;
    alert("you purchased upgrade, harvest reward is now 30! (15 > 30)");
    document.getElementById("buybonus").disabled = true;
    document.getElementById("buybonus").textContent = "PURCHASED";
    updatecoin2();
}

function buyhat() {
    if (coins < 30) {
        alert("not enough coin, keep planting!");
        return;
    }

    coins -= 30;
    alert("you purchased farmer hat, nothing to do with it!");
    document.getElementById("buyhat").disabled = true;
    document.getElementById("buyhat").textContent = "PURCHASED";
}

function updatestatistic() {
    document.getElementById("totalcoin").textContent = totalcoinearned;
    document.getElementById("totalseed").textContent = totalseedpurchased;
    document.getElementById("totalharvested").textContent = totalcarrotharvested;
}


//ship tomorrow