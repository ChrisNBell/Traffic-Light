$(document).ready(function(){

    var greenLight = {
        //the current arrangement of colors
    }
    
    var yellowLight = {
        //green dim color
        //yellow bright color
        //red dim color
    }

    var redLight = {
        //green dim color
        //yellow dim color
        //red bright color
    }

    const yellowOn = document.getElementsByClassName('dot').getElementsById('yellow');
    yellowOn.style.backgroundColor = yellow;

    var next = yellowLight;
    var changeColor = function() {
        $(".dot#red").css("background-color", nextred.background-color);
        $(".dot#yellow").css("background-color", nextyellow.background-color);
        $(".dot#green").css("background-color", nextgreen.background-color);

        nextyellow="yellow";
        nextred="red";


    }

    var clickButton = $("#clicker");
    clickButton.click(changeColor)

})