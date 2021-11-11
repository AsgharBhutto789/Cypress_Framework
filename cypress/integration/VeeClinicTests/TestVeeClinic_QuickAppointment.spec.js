import {VeeClinic_LoginPage} from "../../Pages/VeeClinicPages/Page_VeeClinicLogin"  
import {Action_Class} from "../../Actions/Page_Actions"
import {VeeClinic_QuickAppointment} from "../../Pages/VeeClinicPages/Page_VeeClinicQuickAppointment"  
const loginpage = new VeeClinic_LoginPage()
const newVeeClinic_QuickAppointment = new VeeClinic_QuickAppointment()

    function rand(length, current) {
    current = current ? current : '';
    return length ? rand(--length, "ABCDEFGHIJKLMNOPQRSTUVWXTZabcdefghiklmnopqrstuvwxyz".charAt(Math.floor(Math.random() * 99)) + current) : current;
    }
    var firstname 
    var lastname
    var fullName
    const action= new Action_Class

/// <reference types="cypress" />
//Test Scenerio
describe('VeeClinic Quick Appointment Test', function(){

    beforeEach(function(){
// Fixture is used for search the files with the specified name within the fixturesFolder 
    cy.fixture('VeeClinic_LoginData').then(function(data){

    this.data=data
    
 })
})
beforeEach(function(){

    cy.fixture('VeeClinic_QuickAppointment').then(function(quick_data){
    
    this.quick_data=quick_data
     
 })
})
beforeEach(function(){
    // Fixture is used for search the files with the specified name within the fixturesFolder 
    cy.fixture('VeeMedApplications_Urls').then(function(url){
        
    this.url=url
     })
})
// go to url with credencials
    it('Create Quick Appointment' , function(){

    loginpage.navigate(this.url.veeclinic_url);
    console.log('Navigated to VeeClinic URL')

    loginpage.enterEmailPass(this.data.email, this.data.pass);
    console.log('Enter Email, Password to Login VeeClinic')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')

    action.ShouldHave(loginpage.getname, "Khatri, R")
    console.log('User must be logged in with the Specified User, User name must be displayed')
  
    newVeeClinic_QuickAppointment.quickAppointment()
    console.log('Clicking on quick appointment button, form should be display')

    newVeeClinic_QuickAppointment.selectPatnerSiteAndFacility()
    console.log('selecting all drop-down values')

    firstname = this.quick_data.FirstName + rand(10)
    lastname =  this.quick_data.LastName + rand(10)

    newVeeClinic_QuickAppointment.insertFormDetails(firstname,lastname,this.quick_data.MNum,this.quick_data.Email,this.quick_data.Reason)
    console.log('filling information in all feilds and Submit')

    const fileName  = 'veeone.png';
    fullName = firstname+newVeeClinic_QuickAppointment.spacing+ lastname
    newVeeClinic_QuickAppointment.uploadQuickPatient(fullName,fileName);
    console.log('Uploaded Document to added patient')
    action.wait()

    newVeeClinic_QuickAppointment.viewDocument(fullName);
    console.log('click on View button of  added patient')

    newVeeClinic_QuickAppointment.deleteDocument()
    console.log('deleting uploaded document ')

})

//create quick appointment
it('Delete Appointment' , function(){  
newVeeClinic_QuickAppointment.deleteQuickPatient(fullName)
console.log('delete added new quick patient')
})

})