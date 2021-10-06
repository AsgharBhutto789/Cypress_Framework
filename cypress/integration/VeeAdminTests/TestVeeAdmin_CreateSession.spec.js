import { VeeAdmin_LoginPage } from "../../Pages/VeeAdminPages/Page_VeeAdminLogin"
import { VeeAdmin_DashboardPage} from "../../Pages/VeeAdminPages/Page_VeeAdminDashboard"
import {CreateNewSession_Page} from "../../Pages/VeeAdminPages/Page_VeeAdminCreateNewAppoitment"
//import { CreateNewSession_Page} from "../../Pages/VeeAdminPages/Page_VeeAdminCreateNewAppoitment"
//import {VeeAdmin_LoginPage} from "../VeemedPages/VeeAdminPages/Page_VeeAdminLogin"    
//const loginpage = new VeeAdmin_LoginPage()

const loginpage= new VeeAdmin_LoginPage
const dashboardpage= new VeeAdmin_DashboardPage
const sessionpage = new CreateNewSession_Page
//const createSessionpage= new CreateNewSession_Page
/// <reference types="cypress" />

//Test Scenerio
describe('VeeAdmin Create Session', function(){

//part of before hook
    before(function(){

// Fixture is used for search the files with the specified name within the fixturesFolder 
    cy.fixture('VeeAdmin_LoginData').then(function(data){

    this.data=data
}) 
})
before(function(){

    cy.fixture('VeeAdmin_CreateSessionData').then(function(session_data){
    
    this.session_data=session_data
     
 })
})
// It blog defines that this is the test case
it('Add Appointment After Login' , function(){

    loginpage.navigate(this.data.url);
    console.log('Navigated to VeeAdmin URL')

    loginpage.enterEmailPass(this.data.email, this.data.pass);
    console.log('Enter Email, Password to Login VeeAdmin')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')

    dashboardpage.newSession();

    sessionpage.selectEndpointAndSpeciality('MyEndpoint');

    sessionpage.createNewSession(this.session_data.firstname, this.session_data.lastname, this.session_data.dob,
    this.session_data.MRN, this.session_data.requestreason, this.session_data.physicianname, this.session_data.physiciancell);
     console.log('Creating New Session Request')

    dashboardpage.verifyEndpointName(this.session_data.MRN, this.session_data.ednpointname)
    console.log('Checking the Value Presence based on created MRN by iterating rows., Verify that the Session record must be displayed along with Endpoint Name')

   
    //cy.get('.name').should('have.text', 'Khatri, R')
    
    })

})