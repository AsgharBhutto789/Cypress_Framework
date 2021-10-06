import { VeeAdmin_LoginPage } from "../../Pages/VeeAdminPages/Page_VeeAdminLogin"
import { VeeAdmin_DashboardPage} from "../../Pages/VeeAdminPages/Page_VeeAdminDashboard"
import {Action_Class} from "../../Actions/Page_Actions"
import {VeeAdmin_UserPage} from "../../Pages/VeeAdminPages/Page_VeeAdminUser"
import {VeeAdmin_AddNewUserPage} from "../../Pages/VeeAdminPages/Page_VeeAdminAddNewUser"
import { VeeAdmin_MenusPage} from "../../Pages/VeeAdminPages/Page_VeeAdminMeus"
//import {VeeAdmin_LoginPage} from "../VeemedPages/VeeAdminPages/Page_VeeAdminLogin"    
//const loginpage = new VeeAdmin_LoginPage()

const loginpage= new VeeAdmin_LoginPage
const dashboardpage= new VeeAdmin_DashboardPage
const userpage = new VeeAdmin_UserPage
const newuserpage = new VeeAdmin_AddNewUserPage
const menupage= new VeeAdmin_MenusPage
const action= new Action_Class
/// <reference types="cypress" />

//Test Scenerio
describe('VeeAdmin Application CRUD User Test', function(){

//part of before hook
beforeEach(function(){

    // Fixture is used for search the files with the specified name within the fixturesFolder 
        cy.fixture('VeeAdmin_LoginData').then(function(data){
    
        this.data=data
    }) 
    })

beforeEach(function(){

        cy.fixture('VeeAdmin_AddUser').then(function(user_data){
        
        this.user_data=user_data
         
     })
    })
    
// It blog defines that this is the test case
it('Add New User' , function(){

    loginpage.navigate(this.data.url);
    console.log('Navigated to VeeAdmin URL')

    loginpage.enterEmailPass(this.data.email, this.data.pass);
    console.log('Enter Email, Password to Login VeeAdmin')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')

    loginpage.clickonHumbergerbtn();

    action.ShouldHave(loginpage.getname, "Khatri, R")
    console.log('User must be logged in with the Specified User, User name must be displayed')

    menupage.navigateToTab("user");
    console.log('Navigated on User Tab')

    loginpage.clickonHumbergerbtn();

    userpage.addUser()

    newuserpage.AddNewUser(this.user_data.email, this.user_data.phone,  this.user_data.firstname, this.user_data.lastname, this.user_data.zip, 
    this.user_data.employer, this.user_data.credentials, this.user_data.title, this.user_data.State, this.user_data.usertype)
   
    newuserpage.AddadditionalUserInfo(this.user_data.dea, this.user_data.npi, this.user_data.pgroup,
     this.user_data.State, this.user_data.licensednumber)

    userpage.searchAdduser(this.user_data.firstname)

     action.wait()
 
     userpage.verifyAddedUserName(this.user_data.email, this.user_data.firstname)
       
   
    })

        
// It blog defines that this is the test case
it.skip('Search and Verify added User' , function(){

    loginpage.navigate(this.data.url);
    console.log('Navigated to VeeAdmin URL')

    loginpage.enterEmailPass(this.data.email, this.data.pass);
    console.log('Enter Email, Password to Login VeeAdmin')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')

    loginpage.clickonHumbergerbtn();

    action.ShouldHave(loginpage.getname, "Khatri, R")
    console.log('User must be logged in with the Specified User, User name must be displayed')

    menupage.navigateToTab("user");
    console.log('Navigated on User Tab')

    loginpage.clickonHumbergerbtn();

    userpage.searchAdduser("salman khan")

    action.wait()

    userpage.verifyAddedUserName(this.user_data.email, "salman")
   
    })

it('Edit User' , function(){

        userpage.clickonEditUserBtn(this.user_data.email)
        console.log('Click on Edit User')
        
        newuserpage.UpdateUser(this.user_data.newemployer);
        console.log('Updating User')
    
        userpage.verifyUpdatedEmployee(this.user_data.email, this.user_data.newemployer)
        console.log('Verify that the Employee Name must be Updated')
    
       // action.shouldHave(partnersitepage.getPartnersiteName, this.partnersite_data.newpartnersite);
         
        action.wait()
    
    })

})