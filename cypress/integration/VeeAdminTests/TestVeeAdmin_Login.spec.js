import { VeeAdmin_LoginPage } from "../../Pages/VeeAdminPages/Page_VeeAdminLogin"
import { VeeAdmin_DashboardPage} from "../../Pages/VeeAdminPages/Page_VeeAdminDashboard"
import {Action_Class} from "../../Actions/Page_Actions"
//import {VeeAdmin_LoginPage} from "../VeemedPages/VeeAdminPages/Page_VeeAdminLogin"    
//const loginpage = new VeeAdmin_LoginPage()

const loginpage= new VeeAdmin_LoginPage
const dashboardpage= new VeeAdmin_DashboardPage
const action= new Action_Class
/// <reference types="cypress" />

//Test Scenerio
describe('VeeAdmin Application Login Test', function(){

//part of before hook
before(function(){

    // Fixture is used for search the files with the specified name within the fixturesFolder 
        cy.fixture('VeeAdmin_LoginData').then(function(data){
    
        this.data=data
    }) 
    })
    
// It blog defines that this is the test case
it('VeeAdmin Login' , function(){

    loginpage.navigate(this.data.url);
    console.log('Navigated to VeeAdmin URL')

    loginpage.enterEmailPass(this.data.email, this.data.pass);
    console.log('Enter Email, Password to Login VeeAdmin')

    loginpage.clickonLoginBtn();
    console.log('Clicked on Login Button')

    loginpage.clickonHumbergerbtn();

    action.ShouldHave(loginpage.getname, "Khatri, R")
    console.log('User must be logged in with the Specified User, User name must be displayed')

    loginpage.clickonLogoutBtn();
    console.log('Clicked on Logout Button')
   
   
    })

})