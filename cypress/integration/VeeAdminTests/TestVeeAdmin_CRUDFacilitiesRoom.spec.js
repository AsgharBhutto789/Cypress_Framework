import { VeeAdmin_LoginPage } from "../../Pages/VeeAdminPages/Page_VeeAdminLogin"
import {VeeAdmin_AddRoomPage} from "../../Pages/VeeAdminPages/Page_VeeAdminAddRoom"
import { VeeAdmin_DashboardPage} from "../../Pages/VeeAdminPages/Page_VeeAdminDashboard"

//import{VeeAdmin_AddRoomPage} from "../../Pages/VeeAdminPages/Page_VeeAdminAddRoom"


import { VeeAdmin_MenusPage} from "../../Pages/VeeAdminPages/Page_VeeAdminMeus"
import {Action_Class} from "../../Actions/Page_Actions"

const loginpage= new VeeAdmin_LoginPage
const dashboardpage= new VeeAdmin_DashboardPage
const menupage= new VeeAdmin_MenusPage
const addroompage = new VeeAdmin_AddRoomPage
const action= new Action_Class
/// <reference types="cypress" />

//Test Scenerio
describe('VeeAdmin CRUD FacilityRoom', function(){

    //part of before hook
        beforeEach(function(){
    
    // Fixture is used for search the files with the specified name within the fixturesFolder 
        cy.fixture('VeeAdmin_LoginData').then(function(data){
    
        this.data=data
    }) 
    })
    beforeEach(function(){
    
        cy.fixture('VeeAdmin_AddRoom').then(function(facilityroom_data){
        
        this.facilityroom_data=facilityroom_data
         
     })
    })

    // It blog defines that this is the test case
it('Add Room' , function(){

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

    addroompage.clickonroom_tab();
   console.log('Navigated on Room Tab')
    

//    addroompage.clickonAddroom();
//     console.log('Click on Add Room')

   
//     addroompage.AddroomFacility(this.facilityroom_data.roomNo, this.facilityroom_data.roomDecs)
//     console.log('Insert room number and room descr')
  
   
action.wait();
   // addroompage.SearchRoom(this.facilityroom_data.Search)
    addroompage.verifyRoomname(this.facilityroom_data.roomDecs, this.facilityroom_data.roomNo)

    console.log('Checking the Value Presence based on craeted facility added city by iterating rows., Verify that the Facility record must be displayed along with Facility Name')



    action.wait()

 })


})


