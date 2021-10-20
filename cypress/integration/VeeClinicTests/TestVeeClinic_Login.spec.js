import {VeeClinic_LoginPage} from "../../Pages/VeeClinicPages/Page_VeeClinicLogin"  
import {Action_Class} from "../../Actions/Page_Actions"

const loginpage = new VeeClinic_LoginPage()
const action= new Action_Class

/// <reference types="cypress" />
//Test Scenerio
describe('VeeClinic Application Login Test', function(){

    before(function(){
// Fixture is used for search the files with the specified name within the fixturesFolder 
    cy.fixture('VeeClinic_LoginData').then(function(data){

    this.data=data
    
 })
})

beforeEach(function(){
    // Fixture is used for search the files with the specified name within the fixturesFolder 
    cy.fixture('VeeMedApplications_Urls').then(function(url){
        
    this.url=url
     })
})
// It blog defines that this is the test case
    it('VeeClinic Login' , function(){

    loginpage.navigate(this.url.veeclinic_url);
    console.log('Navigated to VeeClinic URL')

    loginpage.enterEmailPass(this.data.email, this.data.pass);
    console.log('Enter Email, Password to Login VeeClinic')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')

    action.ShouldHave(loginpage.getname, "Khatri, R")
    console.log('User must be logged in with the Specified User, User name must be displayed')

    loginpage.clickonLogoutBtn();
    console.log('Clicked on Logout Button')
   
    
    })

})