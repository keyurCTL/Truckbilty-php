class CookiesService {
  setCookie(name: string, value: any, days?: number) {
    let expires = "";
    if (days) {
      const date = new Date();
      date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
      expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
  }

  getCookie(name: string) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === ' ') c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  }

  //   verifyUserCookie(keyname:string) {

  //     const cookie = this.getCookie(keyname);

  //     if(cookie){
  //         const decodeToken = jwtDecode(cookie);        
  //         const expiresIn = new Date(decodeToken.exp * 1000);
  //         if (new Date() > expiresIn) {
  //             this.eraseCookie(keyname)
  //             return null;
  //         } else {
  //             return cookie;
  //         }
  //     }else{
  //         return null;
  //     }
  // }

  eraseCookie(name: string, path: string = "/", domain: string = "localhost") {
    console.log(name, "cookie");

    document.cookie = `${name}=; Path=${path}; Expires=Thu, 01 Jan 1970 00:00:00 GMT;${domain ? ` Domain=${domain};` : ""
      }`;
  }

}

export default new CookiesService();
