gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText)
// -------- scroll smooth--------
ScrollSmoother.create({
  smooth: 1.5,
  effects: true
})

function animarPagina() {
  // -------- animação parallax--------
  gsap.from(".hero", {
    opacity: 0,
    duration: 2
  })
  gsap.from("picture:nth-child(2)", {
    y: 60,
    duration: 1.5,
  })
  gsap.from("picture:nth-child(1)", {
    y: -60,
    duration: 1,
  })

  // -------- animação cards--------
  gsap.from(".card", {
    opacity: 0,
    stagger: .3,
    filter: "blur(15px)",
    scrollTrigger: {
      trigger: ".cards",
      start: "0% 80%",
      scrub: true,
      end: "100% 70%"
    }
  })

  // -------- animação lista de cidades--------
  gsap.from(".agradecimentos ul li", {
    opacity: 0,
    x: 40,
    stagger: 0.3,
    filter: "blur(15px)",
    scrollTrigger: {
      trigger: ".agradecimentos ul",
      start: "0% 80%",
      end: "100% 50%",
      scrub: true
    }
  })

  // -------- animação footer--------
  gsap.from("footer", {
    y: "-30%",
    immediateRender: false,
    scrollTrigger: {
      trigger: "footer",
      scrub: true,
      invalidadeOnRefresh: true,
      end: "100% 100%",
    }
  })

  // -------- animação texto--------
  // seleionar todos os elementos com a class stextoSplit
  const gSplit = document.querySelectorAll(".textoSplit");

  // ainmar cada elemento desses grupo -> forEach
  gSplit.forEach(textoUnicoSplit => {
    const split = SplitText.create(textoUnicoSplit, {
      type: "lines, words, chars",
      mask: "lines"
    })

    gsap.from(split.chars, {
      y: 40,
      opacity: 0,
      duration: .3,
      stagger: .03,
      scrollTrigger: {
        trigger: textoUnicoSplit
      }
    })
  })
}

//preloader -> cria timeline

const tl = gsap.timeline({
  onComplete() {
    gsap.to("#preLoader", {
      opacity: 0,
      display: "none",
    });
    animarPagina();
  }
});

tl.to("#preLoader path", {
  duration: 1.5,
  strokeDashoffset: 0,
})
tl.to("#preLoader path", {
  fill: "rgb(168,19,19)",
  duration: .5,
  strokeDashoffset: 0,
})