 // FAQ toggle logic
  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      const answerId = button.getAttribute('aria-controls');
      const answer = document.getElementById(answerId);

      if (expanded) {
        button.setAttribute('aria-expanded', 'false');
        button.classList.remove('open');
        answer.hidden = true;
      } else {
        // Close all others
        document.querySelectorAll('.faq-question').forEach(btn => {
          btn.setAttribute('aria-expanded', 'false');
          btn.classList.remove('open');
        });
        document.querySelectorAll('.faq-answer').forEach(ans => {
          ans.hidden = true;
        });

        // Open this one
        button.setAttribute('aria-expanded', 'true');
        button.classList.add('open');
        answer.hidden = false;
      }
    });
  });

  // On page load, open the second FAQ item as shown in screenshot
  window.addEventListener('DOMContentLoaded', () => {
    const secondBtn = document.getElementById('faq2-btn');
    const secondAnswer = document.getElementById('faq2');
    secondBtn.setAttribute('aria-expanded', 'true');
    secondBtn.classList.add('open');
    secondAnswer.hidden = false;
  });
var a = 2 ;

console.log(a)

  const mobnav = document.querySelector(".navbar");
  const toggleActive =()=>{
    mobnav.classList.toggle("active");
  };

 const buttons = document.querySelectorAll(".menu, .close");
console.log(buttons)
buttons.forEach((e) => {
  e.addEventListener("click", () => toggleActive());
});

const tl = gsap.timeline()
function navbar() {

tl.from('.navbar .logo',{
  x:-100,
  duration:1,
  opacity:0
})
tl.from('.navbar li',{
  y:30,
opacity:0,
duration:1,
})
tl.from('.navbar .auth-links',{
  x:150,
  duration:1,
  opacity:0

},'-=1')
}

navbar();


function home_page() {
gsap.from('.main .hero-text',{
  x:-100,
  opacity:0,
  duration:2
})
gsap.from('.main .hero-image-container',{
  y:50,
  duration:1,
  opacity:0
},'-=1')


}


home_page()


gsap.from('.control .top-left img',{
  x:'-40%',
  opacity:0,
  duration:1.5,
  delay:0.5,
  scrollTrigger:{
    trigger:'.control',
    scroller:'body',
    start:'top 50%',
    
  }
})

gsap.from('.control .top-right',{
  y:50,
  opacity:0,
  delay:0.5,
  duration:1.5,
  scrollTrigger:{
    trigger:'.control',
    scroller:'body',
    start:'top 50%'
  }
})

gsap.from('.control .phone-container img.phone',{
  x:'50%',
  opacity:0,
  delay:0.5,
  duration:1.5,
  scrollTrigger:{
    trigger:'.control .bottom-right',
    scroller:'body',
    start:'top 50%',
    // markers:true
  }
})

gsap.from('.control .bottom-left',{
  x:'-50%',
  opacity:0,
  delay:0.5,
  duration:1.5,
  scrollTrigger:{
    trigger:'.control .bottom-right',
    scroller:'body',
    start:'top 50%',
    
  }
})

// gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.matchMedia({

  // Desktop view (≥768px)
  "(min-width: 768px)": function () {
    gsap.from('.app-section', {
      y: '30%',
      opacity: 0,
      duration: 1.5,
      scrollTrigger: {
        trigger: '.app-section',
        scroller: 'body',
        start: 'top 50%',
        // markers: true
      }
    });
  },

  // Mobile view (<768px)
  "(max-width: 767px)": function () {
    gsap.from('.app-section', {
      y: '30%',
      opacity: 0,
      duration: 1.5,
      scrollTrigger: {
        trigger: '.app-section',
        scroller: 'body',
        start: 'top 80%',
        // markers: true
      }
    });
  }

});
