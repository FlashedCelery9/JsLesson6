function getCookies(name) {
    let value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
        return decodeURIComponent(parts.pop().split(';').shift());
    }
}
// function getCookie(name) {
//     let matches = document.cookie.match(new RegExp(
//         "(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"
//     ));
//     return matches ? decodeURIComponent(matches[1]) : undefined;
// }
getCookies('cookies');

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

function deleteCookie(name) {
    setCookie( name, '', {'max-age': -1});
}

// deleteCookie('lastname');
console.log('FirstName: ' + getCookies('firstname'));

function refreshHTML(){
    document.getElementById('userInfo').innerHTML = `
    <h2>User info</h2>
    <ul>
        <li>FirstName: ${getCookies('firstname')}</li>
        <li>LastName: ${getCookies('lastname')}</li>
        <li>Phone: ${getCookies('phone')}</li>

    </ul>
    `

}

document.getElementById('edit').addEventListener('submit', (e) => {
    let formData = new FormData(e.target);
    if(formData.get("password") === getCookies('password')){
        formData.forEach((item, key) => {
           if(key !== 'password'){
               setCookie(key, item);
           }
        });
        window.alert('User info could not be updated!');
    }
    else{
        window.alert("Please enter a valid password");
    }
});
document.getElementById('phone').addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '');
});
refreshHTML();