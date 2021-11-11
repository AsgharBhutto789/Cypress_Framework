import {VeeClinic_LoginPage} from "../../Pages/VeeClinicPages/Page_VeeClinicLogin"  
import {Action_Class} from "../../Actions/Page_Actions"
import {VeeClinic_Patients} from "../../Pages/VeeClinicPages/Page_VeeClinicPatients"  
const loginpage = new VeeClinic_LoginPage()
const newVeeClinic_Patients = new VeeClinic_Patients()

const action= new Action_Class
function rand(length, current) {
    current = current ? current : '';
    return length ? rand(--length, "ABCDEFGHIJKLMNOPQRSTUVWXTZabcdefghiklmnopqrstuvwxyz".charAt(Math.floor(Math.random() * 99)) + current) : current;
    }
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

    cy.fixture('VeeClinic_Patients').then(function(patients_data){
    
    this.patients_data=patients_data
     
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
    action.wait()
    })

    it('Go to Patient' , function(){
        newVeeClinic_Patients.patient_module()        
        console.log('Clicking on patients tab, form should be display')
        newVeeClinic_Patients.search_Patient('{enter}')
        action.wait()
        newVeeClinic_Patients.search_Patient(this.patients_data.SearchName)
        newVeeClinic_Patients.search_Patient('{enter}')
        newVeeClinic_Patients.detail()
        newVeeClinic_Patients.formUpdate(this.patients_data.firstName+rand(5),this.patients_data.lastName,this.patients_data.Email)
    })

    it('uplaad patient document' , function(){
        const fileName  = 'veeone.png';
        newVeeClinic_Patients.upload_document(fileName)
        action.wait()
    })

})