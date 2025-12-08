const images = {
  0: "https://images.pexels.com/photos/35094229/pexels-photo-35094229.jpeg",
  1: "https://images.pexels.com/photos/33652443/pexels-photo-33652443.jpeg",
  2: "https://images.pexels.com/photos/4321192/pexels-photo-4321192.jpeg",
  3: "https://images.pexels.com/photos/8728612/pexels-photo-8728612.jpeg",
  4: "https://images.pexels.com/photos/29968179/pexels-photo-29968179.jpeg",
  5: "https://images.pexels.com/photos/4322441/pexels-photo-4322441.jpeg",
  6: "https://images.pexels.com/photos/1524620/pexels-photo-1524620.jpeg",
  7: "https://images.pexels.com/photos/4736967/pexels-photo-4736967.jpeg",
  8: "https://images.pexels.com/photos/15884724/pexels-photo-15884724.jpeg",
};


let text = document.querySelector(".textWrapper h1");
let box = document.querySelector(".textWrapper");

let textWidth = text.getBoundingClientRect().width;
let boxWidth = box.getBoundingClientRect().width;

let shift = textWidth - boxWidth;

let textValue = text.textContent;
const fragment = document.createDocumentFragment();

for(let i = 0; i < textValue.length; i++) {
    let span = document.createElement("span")
    span.textContent = textValue[i]
    span.style.backgroundImage = `url(${images[i]})`
    fragment.appendChild(span)
}

text.textContent = ""

text.appendChild(fragment)

gsap.to(".textWrapper h1", {
    transform: `translateX(-${shift}px)`,
    scrollTrigger: {
        trigger: "#page2",
        // markers: true,
        start: "top 0",
        end: "top -50%",
        scrub: 1,
        pin:true
    }
})