import { VeeAdmin_LoginPage } from "../../Pages/VeeAdminPages/Page_VeeAdminLogin"
import { VeeAdmin_DashboardPage} from "../../Pages/VeeAdminPages/Page_VeeAdminDashboard"
import { VeeAdmin_AddPartnerSitesPage} from "../../Pages/VeeAdminPages/Page_VeeAdminAddPartnerSite"
import { VeeAdmin_PartnerSitesPage} from "../../Pages/VeeAdminPages/Page_VeeAdminPartnerSites"
import { VeeAdmin_MenusPage} from "../../Pages/VeeAdminPages/Page_VeeAdminMeus"
import {Action_Class} from "../../Actions/Page_Actions"


//import {VeeAdmin_LoginPage} from "../VeemedPages/VeeAdminPages/Page_VeeAdminLogin"    
//const loginpage = new VeeAdmin_LoginPage()

const loginpage= new VeeAdmin_LoginPage
const dashboardpage= new VeeAdmin_DashboardPage
const addPartnersitepage= new VeeAdmin_AddPartnerSitesPage
const partnersitepage= new VeeAdmin_PartnerSitesPage
const menupage= new VeeAdmin_MenusPage
const action= new Action_Class
/// <reference types="cypress" />

//Test Scenerio
describe('VeeAdmin CRUD Partnersite', function(){

//part of before hook
    beforeEach(function(){

// Fixture is used for search the files with the specified name within the fixturesFolder 
    cy.fixture('VeeAdmin_LoginData').then(function(data){

    this.data=data
}) 
})
beforeEach(function(){

    cy.fixture('VeeAdmin_AddPartnersite').then(function(partnersite_data){
    
    this.partnersite_data=partnersite_data
     
 })
})
// It blog defines that this is the test case
it('Add Partnersite' , function(){

    loginpage.navigate(this.data.url);
    console.log('Navigated to VeeAdmin URL')

    loginpage.enterEmailPass(this.data.email, this.data.pass);
    console.log('Enter Email, Password to Login VeeAdmin')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')

    loginpage.clickonHumbergerbtn();

    action.ShouldHave(loginpage.getname, "Khatri, R")
    console.log('User must be logged in with the Specified User, User name must be displayed')

    menupage.navigateToTab("partnersite");
    console.log('Navigated on Partnersite Tab')

    loginpage.clickonHumbergerbtn();

    partnersitepage.clickonAddPartnersiteBtn();
    console.log('Click on AddPartnersite Button')

    addPartnersitepage.AddNewPartnersite(this.partnersite_data.name, this.partnersite_data.description, this.partnersite_data.physiciancell,
    this.partnersite_data.address, this.partnersite_data.zipcode);
    console.log('Adding New Partnersite')

    action.ShouldVisibleInTable(partnersitepage.checkIspresence, 'td', this.partnersite_data.name)
    console.log('Check the partnersite must be created and displayed inside the table.')

    partnersitepage.verifyPartnersiteState(this.partnersite_data.description, this.partnersite_data.state)
    
    console.log('Checking the Value Presence based on created description by iterating rows., Verify that the Partnersite record must be displayed along with State')

    action.wait()

    
    })

 it('Edit Partnersite' , function(){

    partnersitepage.clickonEditPartnersiteBtn(this.partnersite_data.description)
    console.log('Click on Edit Partnersite')
    
    addPartnersitepage.UpdatePartnersite(this.partnersite_data.newpartnersite, this.partnersite_data.cityname);
    console.log('Updating Partnersite')

    partnersitepage.verifyPartnersiteCity(this.partnersite_data.description, this.partnersite_data.cityname)
    console.log('Verify that the Description and City Name must be Updated')

   // action.shouldHave(partnersitepage.getPartnersiteName, this.partnersite_data.newpartnersite);
     
    action.wait()

})

it('Delete Partnersite' , function(){
        

    partnersitepage.clickonRemovePartnersiteBtn(this.partnersite_data.description);
    console.log('Click on Delete Partnersite Button')

    action.ClickElementBy_Xpath(partnersitepage.dialog_Deleteoption)
    console.log('Deleting Partnersite')

     action.ShouldNotVisible(partnersitepage.verifyPartnersiteName)
     console.log('Verify that the created partnersite must be Deleted')
        
    

})

})