import {VeeDoc_LoginPage} from "../../Pages/VeeDocPages/Page_VeedocLogin"   
import {Action_Class} from "../../Actions/Page_Actions"

const loginpage = new VeeDoc_LoginPage()
const action= new Action_Class
/// <reference types="cypress" />
//Test Scenerio
describe('VeeDoc Application Login Test', function(){

    before(function(){
// Fixture is used for search the files with the specified name within the fixturesFolder 
    cy.fixture('VeeDoc_LoginData').then(function(data){

    this.data=data

 })
 
})
// It blog defines that this is the test case
it('VeeDoc Login' , function(){
   
   // loginpage.navigate(this.data.Test[0].url)
  //  testData.forEach((credentials) => {
   //     loginpage.enterEmailPass(credentials.name, credentials.password);
     
// });
    loginpage.navigate(this.data.url);
    console.log('Navigated to VeeDoc URL')

    loginpage.enterEmailPass(this.data.email, this.data.pass);
    console.log('Enter Email, Password to Login VeeDoc')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')
   
    action.ShouldHave(loginpage.getname, "Khatri, R")
    console.log('User must be logged in with the Specified User, User name must be displayed')
    
   loginpage.clickonLogoutBtn();
   console.log('Clicked on Logout Button')
    
    })

})