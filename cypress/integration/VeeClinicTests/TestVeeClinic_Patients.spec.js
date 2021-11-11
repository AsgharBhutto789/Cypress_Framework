import {VeeClinic_LoginPage} from "../../Pages/VeeClinicPages/Page_VeeClinicLogin"  
import {Action_Class} from "../../Actions/Page_Actions"
import {VeeClinic_Patients} from "../../Pages/VeeClinicPages/Page_VeeClinicPatients" 
import {VeeClinic_MenusPage} from "../../Pages/VeeClinicPages/Page_VeeClinicMenus" 

const loginpage = new VeeClinic_LoginPage()
const newVeeClinic_Patients = new VeeClinic_Patients()
const menupage = new VeeClinic_MenusPage()

const action= new Action_Class
function rand(length, current) {
    current = current ? current : '';
    return length ? rand(--length, "ABCDEFGHIJKLMNOPQRSTUVWXTZabcdefghiklmnopqrstuvwxyz".charAt(Math.floor(Math.random() * 99)) + current) : current;
    }
/// <reference types="cypress" />
//Test Scenerio
describe('VeeClinic Patients Tab Test', function(){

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
    it('Go to Patient' , function(){

    loginpage.navigate(this.url.veeclinic_url);
    console.log('Navigated to VeeClinic URL')

    loginpage.enterEmailPass(this.data.email, this.data.pass);
    console.log('Enter Email, Password to Login VeeClinic')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')

    action.ShouldHave(loginpage.getname, "Khatri, R")
    console.log('User must be logged in with the Specified User, User name must be displayed')
    

    menupage.navigateToTab("Patient") 
    console.log('Navigate to patient tab ')

    
    newVeeClinic_Patients.search_Patient(this.patients_data.SearchName)
    console.log('Search patient via name')

    newVeeClinic_Patients.detail()
    console.log('Click on details button on associated result')

    newVeeClinic_Patients.editPatientDetails(this.patients_data.firstName+rand(5),this.patients_data.lastName,this.patients_data.Email)
    console.log('Updating the Patient details')
})

    it('Upload Patient Document' , function(){
        const fileName  = 'veeone.png';
        newVeeClinic_Patients.uploadDocument(fileName)
    })

})