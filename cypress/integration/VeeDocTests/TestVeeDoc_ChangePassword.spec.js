import {VeeDoc_MenusPage} from "../../Pages/VeeDocPages/Page_VeeDocMenus"  
import {VeeDoc_LoginPage} from "../../Pages/VeeDocPages/Page_VeedocLogin"  
import {VeeDoc_ChangePasswordPage} from "../../Pages/VeeDocPages/Page_VeeDocChangepassword"  
import {Action_Class} from "../../Actions/Page_Actions"

const loginpage = new VeeDoc_LoginPage()  
const menu = new VeeDoc_MenusPage()
const changepasspage = new VeeDoc_ChangePasswordPage()
const action= new Action_Class
/// <reference types="cypress" />

//Test Scenerio
describe('VeeDoc Change Password', function(){

beforeEach(function(){
// Fixture is used for search the files with the specified name within the fixturesFolder 
    cy.fixture('VeeDoc_LoginData').as('login')
   
 
})
beforeEach(function(){

    cy.fixture('VeeDoc_ChangePassword').as('password')
   
})

beforeEach(function(){
    // Fixture is used for search the files with the specified name within the fixturesFolder 
    cy.fixture('VeeMedApplications_Urls').then(function(url){
        
    this.url=url
     })
    })
// It blog defines that this is the test case
it('VeeDoc Profile Update' , function(){

    const password = this.password.ChangePassword[2]
    const login = this.login.Login[2]

    loginpage.navigate(this.url.veedoc_url);
    console.log('Navigated to VeeDoc URL')

    loginpage.enterEmailPass(login.email, login.pass);
    console.log('Enter Email, Password to Login VeeDoc')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')

    //Changing Password
    changepasspage.changePassword(password.pass, password.newpass)
    console.log('Navigate to profile change password tab and updating the password')

    menu.navigateToTab("Logout")
    console.log('Clicked on Logout Icon')
    action.VerifyUrlChange("#/login")
    action.wait()

    //Logged In with updated password to verify password change
    loginpage.enterEmailPass(password.email, password.newpass);
    console.log('Enter Email, Password to Login VeeDoc')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')

    action.ShouldHave(loginpage.getname, "Hassan, Z")
    console.log('User must be logged in with the Specified User with new password, User name must be displayed')

    // Reverting the passworrd back to original for further test case execution
    changepasspage.revertPassword(password.newpass, password.pass)
    console.log('Clicked on Edit Profile icon/ button')

    menu.navigateToTab("Logout")
    console.log('Clicked on Logout Icon')
    action.VerifyUrlChange("#/login")
    action.wait()

    //Again Login to verify the password must be reverted and user successfully logged In
    loginpage.enterEmailPass(password.email, password.pass);
    console.log('Enter Email, Password to Login VeeDoc')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')

    action.ShouldHave(loginpage.getname, "Hassan, Z")
    console.log('User must be logged in with the Specified User with old password, User name must be displayed')
    
    
    
    })

})