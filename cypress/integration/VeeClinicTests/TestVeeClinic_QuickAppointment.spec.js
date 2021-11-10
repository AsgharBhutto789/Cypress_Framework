import {VeeClinic_LoginPage} from "../../Pages/VeeClinicPages/Page_VeeClinicLogin"  
import {Action_Class} from "../../Actions/Page_Actions"
import {VeeClinic_QuickAppointment} from "../../Pages/VeeClinicPages/Page_VeeClinicQuickAppointment"  
const loginpage = new VeeClinic_LoginPage()
const newVeeClinic_QuickAppointment = new VeeClinic_QuickAppointment()

    function rand(length, current) {
    current = current ? current : '';
    return length ? rand(--length, "ABCDEFGHIJKLMNOPQRSTUVWXTZabcdefghiklmnopqrstuvwxyz".charAt(Math.floor(Math.random() * 99)) + current) : current;
    }
    var firstname2 
    var  lastname2
    var mix
    const action= new Action_Class

/// <reference types="cypress" />
//Test Scenerio
describe('VeeClinic Application Login Test', function(){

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
    it('VeeClinic Login' , function(){

    loginpage.navigate(this.url.veeclinic_url);
    console.log('Navigated to VeeClinic URL')

    loginpage.enterEmailPass(this.data.email, this.data.pass);
    console.log('Enter Email, Password to Login VeeClinic')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')

    action.ShouldHave(loginpage.getname, "Khatri, R")
    console.log('User must be logged in with the Specified User, User name must be displayed')
    })

    // create quick appointment
    it('Quick Appointment' , function(){

    newVeeClinic_QuickAppointment.quickAppointment()
    console.log('Clicking on quick appointment button, form should be display')

    newVeeClinic_QuickAppointment.quickAppointmentSchedule()
    console.log('selecting all drop-down values')

    firstname2 = this.quick_data.FirstName + rand(10)
    lastname2 =  this.quick_data.LastName + rand(10)

    newVeeClinic_QuickAppointment.insertFormDetails(firstname2,lastname2,this.quick_data.MNum,this.quick_data.Email,this.quick_data.Reason)
    console.log('filling information in all feilds and Submit')

    const fileName  = 'veeone.png';
    mix = firstname2+newVeeClinic_QuickAppointment.spacing+ lastname2
    newVeeClinic_QuickAppointment.uploadquickpatient(mix,fileName);
    console.log('Uploaded Document to added patient')
    action.wait()

    newVeeClinic_QuickAppointment.viewDocument(mix);
    console.log('click on View button of  added patient')

    newVeeClinic_QuickAppointment.viewUploadedDocument()
    console.log('View upload document ')

  

})


//create quick appointment
it('Delete Appointment' , function(){  
newVeeClinic_QuickAppointment.deletequickpatient(mix)
console.log('delete added new quick patient')
})

})