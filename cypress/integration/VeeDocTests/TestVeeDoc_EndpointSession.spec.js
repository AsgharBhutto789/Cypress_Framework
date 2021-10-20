import {VeeDoc_MenusPage} from "../../Pages/VeeDocPages/Page_VeeDocMenus"  
import {VeeDoc_LoginPage} from "../../Pages/VeeDocPages/Page_VeedocLogin"  
import {VeeDoc_EndpointPage} from "../../Pages/VeeDocPages/Page_VeeDocEndpoint"  
import {Action_Class} from "../../Actions/Page_Actions"

const loginpage = new VeeDoc_LoginPage()  
const menupage = new VeeDoc_MenusPage()
const endpointpage = new VeeDoc_EndpointPage()
const action= new Action_Class
/// <reference types="cypress" />

//Test Scenerio
describe('VeeDoc Connect with Endpoint', function(){

    before(function(){
// Fixture is used for search the files with the specified name within the fixturesFolder 
    cy.fixture('VeeDoc_LoginData').as('login')
   
 
})
beforeEach(function(){

    cy.fixture('VeeMedApplications_Urls').then(function(url){
        
    this.url=url
     })
 })
// It blog defines that this is the test case
it('VeeDoc Connect Endpoint' , function(){

    const login = this.login.Login[0]

    loginpage.navigate(this.url.veedoc_url);
    console.log('Navigated to VeeDoc URL')


    loginpage.enterEmailPass(login.email, login.pass);
    console.log('Enter Email, Password to Login VeeDoc')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')

    action.ShouldHave(loginpage.getname, "Khatri, R")
    console.log('User must be logged in with the Specified User, User name must be displayed')

    menupage.navigateToTab("Endpoint")
    console.log('Navigated on Endpoint Tab')

    endpointpage.Connect_EndpointSession()
    console.log('Connected to Endpoint Session')

    endpointpage.clickonConnectBtn("Zee PC")

    endpointpage.Confirm_EndpointSession()

    action.ShouldHave(endpointpage.getEndpointname, "Zee PC (abc)")
    console.log('Endpoint Name and location must be displayed to verify the session connection')

    endpointpage.EndSession()
    console.log('Session has been ended')

    action.ShouldVisible(endpointpage.surveyDialog)
    console.log('Surevey Dialog must be visible/ displayed after session eneded')

    endpointpage.SkipFeedbackDialog()
    console.log('Skiping the Feedback Dialog')
   
   // cy.get('.name').should('have.text', 'Khatri, R')
    
    
    })

})