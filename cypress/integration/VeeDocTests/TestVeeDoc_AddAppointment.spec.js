import {VeeDoc_MenusPage} from "../../Pages/VeeDocPages/Page_VeeDocMenus"  
import {VeeDoc_LoginPage} from "../../Pages/VeeDocPages/Page_VeedocLogin"  
import {VeeDoc_QuickAppointmentPage} from "../../Pages/VeeDocPages/Page_VeeDocOutpatient_Quickappointment"  
import {VeeDoc_OutpatientPage} from "../../Pages/VeeDocPages/Page_VeedocOutpatient"  
import {Action_Class} from "../../Actions/Page_Actions"


const loginpage = new VeeDoc_LoginPage()  
const menu = new VeeDoc_MenusPage()
const outpatient = new VeeDoc_OutpatientPage
const appointment = new VeeDoc_QuickAppointmentPage()
const action= new Action_Class

/// <reference types="cypress" />

//Test Scenerio
describe('VeeDoc Outpatient Quick Appointment', function(){

beforeEach(function(){
    // Fixture is used for search the files with the specified name within the fixturesFolder 
    cy.fixture('VeeDoc_LoginData').as('login')
           
         
      })
beforeEach(function(){
// Fixture is used for search the files with the specified name within the fixturesFolder 
    cy.fixture('VeeMedApplications_Urls').then(function(url){
    
        this.url=url
 })
})
beforeEach(function(){

    cy.fixture('VeeDoc_AddAppointment').then(function(appoint){
    
    this.appoint=appoint
     
  })

})
// It blog defines that this is the test case
it('VeeDoc OutPatient Add Appointment' , function(){

    const login = this.login.Login[0]

    var today = new Date();
    var date= today.getDate();

    loginpage.navigate(this.url.veedoc_url);
    console.log('Navigated to VeeDoc URL')

    loginpage.enterEmailPass(login.email, login.pass);
    console.log('Enter Email, Password to Login VeeDoc')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')

    //Navigate to Outpatient Menu
    menu.navigateToTab("Outpatient")

    //Quick Appointmnet button
    outpatient.quickAppointment()

    //Adding new Appointment
    appointment.AddQuickAppointment(this.appoint.firstname, this.appoint.lastname, this.appoint.email, this.appoint.cellnumber,
    this.appoint.requestreason)
    console.log('Adding New Quick Appointment')

    //Refresh Appointment
    outpatient.refreshAppointment()
    console.log('Refresh the Appointment Icon')

    action.Contains(outpatient.getDatecolumn, date)
    console.log('Check the Appointment must be created for current date.')

    action.Contains(outpatient.getNamecolumn, this.appoint.firstname)
    console.log('Check the User Name must be added in the list and displayed inside the table.')

    action.ShouldVisibleInTable(outpatient.checkIspresence, 'td' , this.appoint.lastname)
    console.log('Check the facility must be created and displayed inside the table.')

   
    
    })

    it.skip('VeeDoc OutPatient Search Appointment' , function(){
      const login = this.login.Login[0]

      var today = new Date();
      var date= today.getDate();
  
      loginpage.navigate(this.url.veedoc_url);
      console.log('Navigated to VeeDoc URL')
  
      loginpage.enterEmailPass(login.email, login.pass);
      console.log('Enter Email, Password to Login VeeDoc')
  
      loginpage.clickonLoginBtn();
      console.log('Clicked on Login Button')
  
      //Navigate to Outpatient Menu
      menu.navigateToTab("Outpatient")
      
      var today = new Date();
      var date= today.getDate();
  
      //Quick Appointmnet button
      outpatient.searchAppointment(date , this.appoint.firstname)
      console.log('Refresh the Appointment Icon')
  
      action.Contains(outpatient.getNamecolumn, this.appoint.firstname)
    console.log('Check the User Name must be added in the list and displayed inside the table.')

    action.ShouldVisibleInTable(outpatient.checkIspresence, 'td' , this.appoint.lastname)
    console.log('Check the facility must be created and displayed inside the table.')
      })  

})