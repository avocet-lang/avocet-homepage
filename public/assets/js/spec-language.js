function updateSpecLanguage() {
    const section = document.getElementById(window.location.hash.slice(1));
    const edition = section?.closest('#ko, #en') ?? document.getElementById('ko');
    document.documentElement.lang = edition.lang;

    const alternateLink = edition.querySelector('.language-switch a');
    const sectionId = section && section !== edition ? section.id : '';
    const alternateSectionId = edition.lang === 'en' ? sectionId.replace(/^en-/, '') : `en-${sectionId}`;
    alternateLink.hash = document.getElementById(alternateSectionId) ? alternateSectionId : alternateLink.hreflang;
}

updateSpecLanguage();
window.addEventListener('hashchange', updateSpecLanguage);
