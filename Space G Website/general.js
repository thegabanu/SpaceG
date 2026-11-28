const navHome = document.getElementById('navHome');
const navInfo = document.getElementById('navInfo');
const navTut = document.getElementById('navTut');
const navContact = document.getElementById('navContact');

const homeLine = document.getElementById('homeLine');
const infoLine = document.getElementById('infoLine');
const tutorialsLine = document.getElementById('tutorialsLine');
const contactLine = document.getElementById('contactLine');

navHome.addEventListener('mouseenter', () => {
    homeLine.style.scale = '100%';
});
navHome.addEventListener('mouseleave', () => {
    homeLine.style.scale = '0%';
});

navInfo.addEventListener('mouseenter', () => {
    infoLine.style.scale = '100%';
});
navInfo.addEventListener('mouseleave', () => {
    infoLine.style.scale = '0%';
});

navTut.addEventListener('mouseenter', () => {
    tutorialsLine.style.scale = '100%';
});
navTut.addEventListener('mouseleave', () => {
    tutorialsLine.style.scale = '0%';
});

navContact.addEventListener('mouseenter', () => {
    contactLine.style.scale = '100%';
});
navContact.addEventListener('mouseleave', () => {
    contactLine.style.scale = '0%';
});