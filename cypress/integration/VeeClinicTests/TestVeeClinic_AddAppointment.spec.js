import {VeeClinic_LoginPage} from "../../Pages/VeeClinicPages/Page_VeeClinicLogin"  
import {Action_Class} from "../../Actions/Page_Actions"
import {VeeClinic_AddAppointment} from "../../Pages/VeeClinicPages/Page_VeeClinicAddAppointment"  
const loginpage = new VeeClinic_LoginPage()
const newVeeClinic_AddAppointmentpage = new VeeClinic_AddAppointment()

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

    cy.fixture('VeeClinic_AddAppointment').then(function(patient_data){
    
    this.patient_data=patient_data
     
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
    })
    // It blog defines that this is the test case
    it('VeeClinic Add Appointment' , function(){

        newVeeClinic_AddAppointmentpage.addAppointment()
        console.log('click on add appointment')

        newVeeClinic_AddAppointmentpage.newAppointment()
        console.log('click on New appointment')

        newVeeClinic_AddAppointmentpage.newAppointmentSchedule()
        console.log('Fill add new appointment Form')

        newVeeClinic_AddAppointmentpage.patientInformation(this.patient_data.MRN_number,this.patient_data.LastName,this.patient_data.FirstName,this.patient_data.DOBset,this.patient_data.MNum,this.patient_data.Email,this.patient_data.Reason)
        console.log('Fill patient Information')



    })

})