import { VeeAdmin_LoginPage } from "../../Pages/VeeAdminPages/Page_VeeAdminLogin"
import { VeeAdmin_DashboardPage} from "../../Pages/VeeAdminPages/Page_VeeAdminDashboard"
import { VeeAdmin_AddFacilitiesPage} from "../../Pages/VeeAdminPages/Page_VeeAdminAddFacilities"
import { VeeAdmin_FacilitiesPage} from "../../Pages/VeeAdminPages/Page_VeeAdminFacilities"
import { VeeAdmin_MenusPage} from "../../Pages/VeeAdminPages/Page_VeeAdminMeus"
import {Action_Class} from "../../Actions/Page_Actions"


const loginpage= new VeeAdmin_LoginPage
const dashboardpage= new VeeAdmin_DashboardPage
const addfacilitiespage= new VeeAdmin_AddFacilitiesPage
const facilitiespage= new VeeAdmin_FacilitiesPage
const menupage= new VeeAdmin_MenusPage
const action= new Action_Class
/// <reference types="cypress" />

//Test Scenerio
describe('VeeAdmin CRUD Facility', function(){

//part of before hook
    beforeEach(function(){

// Fixture is used for search the files with the specified name within the fixturesFolder 
    cy.fixture('VeeAdmin_LoginData').then(function(data){

    this.data=data
}) 
})
beforeEach(function(){

    cy.fixture('VeeAdmin_AddFacilities').then(function(facility_data){
    
    this.facility_data=facility_data
     
 })
})
// It blog defines that this is the test case
it('Add Facility' , function(){

    loginpage.navigate(this.data.url);
    console.log('Navigated to VeeAdmin URL')

    loginpage.enterEmailPass(this.data.email, this.data.pass);
    console.log('Enter Email, Password to Login VeeAdmin')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')

    loginpage.clickonHumbergerbtn();

    action.ShouldHave(loginpage.getname, "Khatri, R")
    console.log('User must be logged in with the Specified User, User name must be displayed')

    menupage.navigateToTab("facility");
    console.log('Navigated on Facility Tab')

    loginpage.clickonHumbergerbtn();

    facilitiespage.clickonAddFacilityBtn();
    console.log('Click on AddFacility Button')

    addfacilitiespage.AddFacility(this.facility_data.name, this.facility_data.address, this.facility_data.physiciancell,
    this.facility_data.zipcode, this.facility_data.state, this.facility_data.Tableausite, this.facility_data.partnersite,
    this.facility_data.Speciality, this.facility_data.city);
    console.log('Adding Facility')

    action.ShouldVisibleInTable(facilitiespage.checkIspresence, 'td', this.facility_data.city)
    console.log('Check the facility must be created and displayed inside the table.')

    facilitiespage.verifyFacilityName(this.facility_data.city, this.facility_data.name)
    console.log('Checking the Value Presence based on craeted facility added city by iterating rows., Verify that the Facility record must be displayed along with Facility Name')

    action.wait()

    
    })


    it('Edit Facility' , function(){

        facilitiespage.clickonEditFacilityBtn(this.facility_data.city)
        console.log('Click on Edit Facility')
        
        addfacilitiespage.UpdateFacility(this.facility_data.newfacility);
        console.log('Updating Partnersite')
    
        facilitiespage.verifyUpdatedFacilityName(this.facility_data.city, this.facility_data.newfacility)
        console.log('Verify that the Facility Name must be Updated')
         
        action.wait()
    
    })

    it('Delete Facility' , function(){
        

        facilitiespage.clickonRemoveFacilityBtn(this.facility_data.city);
        console.log('Click on Remove Facility Button')
    
        action.ClickElementBy_Xpath(facilitiespage.dialog_Deleteoption)
        console.log('Deleted Facility')
    
        action.ShouldNotVisible(facilitiespage.verifyFacility)
        console.log('Verify that the created facility must be Deleted')
            
        
    
    })


})