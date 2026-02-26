// Copy Server IP
function copyIP(){
    navigator.clipboard.writeText("play.skylithmc.fun");
    alert("Server IP Copied!");
}

// Loading Screen
window.addEventListener("load", () => {
    document.getElementById("loader").style.display = "none";
});

// Particles Background
tsParticles.load("tsparticles", {
    fpsLimit: 60,
    background: {color:"#0a0a0f"},
    particles:{
        number:{value:60, density:{enable:true,value_area:800}},
        color:{value:"#a855f7"},
        shape:{type:"circle"},
        opacity:{value:0.7},
        size:{value:3, random:true},
        move:{enable:true,speed:2,direction:"none",random:false,straight:false,out_mode:"bounce"}
    },
    interactivity:{
        events:{onhover:{enable:true,mode:"repulse"},onclick:{enable:true,mode:"push"}},
        modes:{repulse:{distance:100},push:{particles_nb:4}}
    },
    detectRetina:true
});

// Scroll Animations
ScrollReveal().reveal('section',{duration:1200, distance:'50px', easing:'ease-out', origin:'bottom', interval:200});
