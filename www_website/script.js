// 1. Ana Taşıyıcı ve Animasyon Butonları
const container = document.getElementById('container');


const toSignUpBtn = document.getElementById('toSignUp_'); 
const toLogInBtn = document.getElementById('toLogIn_');  


// 2. Formların Kendisini Seçiyoruz (HTML'deki id'leri kullanarak nokta atışı yapıyoruz)
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// 3. Kayıt Ol (Sign Up) İnputları
const signUpFname = document.getElementById('SignUp-Fname');
const signUpLname = document.getElementById('SignUp-Lname');
const signUpEmail = document.getElementById('SignUp-Email');
const signUpPass = document.getElementById('SignUp-Pass');

const loginEmail = document.getElementById('LogIn-Email');
const loginPassword = document.getElementById('LogIn-Pass');




// ==========================================
// A) PANELLERİ KAYDIRAN BUTONLARIN KODLARI
// ==========================================
if (toSignUpBtn && toLogInBtn && container){
    toSignUpBtn.addEventListener('click', () => {
        container.classList.add('right-panel-active');
        loginForm.reset();
    });
    
    toLogInBtn.addEventListener('click', () => {
        container.classList.remove('right-panel-active');
        signupForm.reset();
    });
}



if(loginForm){
    loginForm.addEventListener('submit',function(event){
        
        const memoryData = localStorage.getItem('kayitliKullanici');
        event.preventDefault();
        
        if(!memoryData){
            alert('No registered user found! Please sign up first');
            return;
        }
        
        const registeredUser = JSON.parse(memoryData);

        if(loginEmail.value === registeredUser.email && 
            loginPassword.value === registeredUser.password){

                alert(`Welcome Back , ${registeredUser.firstName} ! Login successful`);
                container.classList.add('hidden-element');
                loginForm.reset();
            }else{
                alert('Invalid email or password ! Please try again');
            }
    });
}

// ==========================================
// B) VERİ DEPOLAMA (SIGN UP SUBMIT) KODU
// ==========================================
if (signupForm) {
    signupForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Sayfanın yenilenmesini engeller

        // Obje içine kullanıcının yazdığı değerleri topluyoruz
        const mevcutKullaniciVerisi = localStorage.getItem('kayitliKullanici');

        const temizFname = signUpFname.value.trim();
        const temizLname = signUpLname.value.trim();
        const temizEmail = signUpEmail.value.trim();
        const temizPass = signUpPass.value.trim();

        if (temizFname.includes(" ")) {
            alert("First Name cannot contain spaces between letters! Please write it without spaces .");
            return; // Kodu burada keser, kaydetme adımına geçmez!
        }
        
        if (temizLname.includes(" ")) {
            alert("Last Name cannot contain spaces between letters!");
            return; // Kodu burada keser!
        }
        if (temizEmail.includes(" ")) {
            alert("Email cannot contain spaces between letters! Please write it without spaces.");
            return; // Kodu burada keser, kaydetme adımına geçmez!
        }
        if (temizPass.includes(" ")) {
            alert("Password cannot contain spaces between letters! Please write it without spaces .");
            return; // Kodu burada keser, kaydetme adımına geçmez!
        }
        
        
        if(mevcutKullaniciVerisi){
            const kayitliKullanici = JSON.parse(mevcutKullaniciVerisi);

            // Kullanıcının yazmaya çalıştığı mail, hafızadaki mail ile aynı mı?
            if (signUpEmail.value.trim() === kayitliKullanici.email) {
                alert('This email address is already registered! Please use another email or Log In.');
                return; // Kodu burada kesiyoruz, üzerine yazma işlemini engelliyoruz!
             }
        }
            
        
        // 2. Eğer hepsi doluysa kod aşağıya devam eder ve kaydeder:
        const userdata = {
            firstName: signUpFname.value,
            lastName: signUpLname.value,
            email: signUpEmail.value,
            password: signUpPass.value
        };

        localStorage.setItem('kayitliKullanici', JSON.stringify(userdata));
        alert('Great! Your information has been saved by the browser.');
        signupForm.reset();
       
    });
}
