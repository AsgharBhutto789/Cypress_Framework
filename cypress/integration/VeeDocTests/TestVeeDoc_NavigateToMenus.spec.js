import {VeeDoc_LoginPage} from "../../Pages/VeeDocPages/Page_VeedocLogin"   
import {Action_Class} from "../../Actions/Page_Actions"
import {VeeDoc_MenusPage} from "../../Pages/VeeDocPages/Page_VeeDocMenus"

const loginpage = new VeeDoc_LoginPage()
const action= new Action_Class
const menu = new VeeDoc_MenusPage
/// <reference types="cypress" />
//Test Scenerio
describe('VeeDoc Application Naviate to All Menus Test', function(){

    before(function(){
// Fixture is used for search the files with the specified name within the fixturesFolder 
    cy.fixture('VeeDoc_LoginData').as('login')
   
 
})
beforeEach(function(){
    // Fixture is used for search the files with the specified name within the fixturesFolder 
    cy.fixture('VeeMedApplications_Urls').then(function(url){
        
    this.url=url
     })
})

 it('VeeDoc Menus Navigation' , function(){
   
    const login = this.login.Login[0]

     loginpage.navigate(this.url.veedoc_url);
     console.log('Navigated to VeeDoc URL')
 
     loginpage.enterEmailPass(login.email, login.pass);
     console.log('Enter Email, Password to Login VeeDoc')
 
     loginpage.clickonLoginBtn();
     console.log('Clicked on Login Button')

     //Navigate to InPatient tab and its verification
     menu.navigateToTab("Inpatient")
     console.log('User must be Navigated to InPatient Menu Tab')
     action.wait()
     action.VerifyUrlChange("#/home")
     console.log('Verify that the URL must be changed to Home')
     action.ShouldVisible_byXpath(menu.sessionHistory_tab)
     console.log('Session history tab must be visible/ displayed after Navigate to Inpatient menu')

     //Navigate to InPatient tab and its verification
     menu.navigateToTab("Outpatient")
     console.log('User must be Navigated to Outpatient Menu Tab')
     action.wait()
     action.VerifyUrlChange("#/opd")
     console.log('Verify that the URL must be changed to OPD')
     action.ShouldVisible_byXpath(menu.searchAppointment_tab)
     console.log('Search Appointment tab must be visible/ displayed after Navigate to Outpatient menu')

     
    //Navigate to Group Session tab and its verification
     menu.navigateToTab("Groupsession")
     console.log('User must be Navigated to Groupsession Menu Tab')
     action.VerifyUrlChange("#/veegroup")
     console.log('Verify that the URL must be changed to Veegroup')
     action.wait()
     action.ShouldVisible_byXpath(menu.group_tab)
     console.log('Group tab must be visible/ displayed after Navigate to Groupsession menu')

     
    //Navigate to RPM tab and its verification
     menu.navigateToTab("RPM")
     console.log('User must be Navigated to RPM Menu Tab')
     action.VerifyUrlChange("#/rpm")
     console.log('Verify that the URL must be changed to RPM')
     action.wait()
     action.ShouldVisible_byXpath(menu.alert_tab)
     console.log('Alert tab must be visible/ displayed after Navigate to RPM menu')


     //Navigate to Messages tab and its verification
     menu.navigateToTab("Message")
     console.log('User must be Navigated to Message Menu Tab')
     action.VerifyUrlChange("#/messages")
     console.log('Verify that the URL must be changed to Message')
     action.wait()
     action.ShouldVisible_byXpath(menu.chat_tab)
     console.log('Chat tab must be visible/ displayed after Navigate to Message menu')


     //Navigate to Schedule tab and its verification
     menu.navigateToTab("Schedule")
     console.log('User must be Navigated to Schedule Menu Tab')
     action.VerifyUrlChange("#/schedule")
     console.log('Verify that the URL must be changed to Schedule')
     action.wait()
     action.ShouldVisible_byXpath(menu.inpatient_tab)
     console.log('Inpatient tab must be visible/ displayed after Navigate to Schedule menu')


     //Navigate to EdnPoint tab and its verification
     menu.navigateToTab("Endpoint")
     console.log('User must be Navigated to Endpoint Menu Tab')
     action.VerifyUrlChange("#/endpoints")
     console.log('Verify that the URL must be changed to Ednpoint')
     action.wait()
     action.ShouldVisible_byXpath(menu.all_tab)
     console.log('All tab must be visible/ displayed after Navigate to Endpoint menu')


     //Navigate to Radiology tab and its verification
     menu.navigateToTab("Radiology")
     console.log('User must be Navigated to Radiology Menu Tab')
     action.VerifyUrlChange("#/radiology")
     console.log('Verify that the URL must be changed to ragiology')
     action.wait()
     action.ShouldVisible_byXpath(menu.request_tab)
     console.log('Requesy tab must be visible/ displayed after Navigate to Radiology menu')


     //Navigate to Logout tab and its verification
     menu.navigateToTab("Logout")
     action.VerifyUrlChange("#/login")
     action.wait()


 }) 
 
})