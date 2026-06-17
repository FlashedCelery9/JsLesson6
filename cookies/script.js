//cookies key + value
//setCookies  key + value + exp_at
//getCookies key
//deleteCookies key


function setCookie(name, value, options = {}) {
    options = {
        ...options
    }
    if(options.expires instanceof Date) {
        options.expires = options.expires.toUTCString();
    }

    let updatedCookie = encodeURIComponent(name) + '=' + encodeURIComponent(value);

    for (let key in options) {
        updatedCookie += "; " + key;
        if(options[key] !== true) {
            updatedCookie += "=" + options[key];
        }
    }

    console.log(updatedCookie);
    document.cookie = updatedCookie;

}


document.getElementById('userForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const formdata = new FormData(e.target);
    formdata.forEach((item, key) => {
        setCookie(key, item, {secure: true, 'max-age': 3600});
    });

    window.location.href = 'GoToPage.html';
});


