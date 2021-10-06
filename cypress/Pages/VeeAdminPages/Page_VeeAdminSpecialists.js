//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeAdmin_SpecialistsPage{

    //xyz = cy.get('mat-select[placeholder="Partner Sites"]')
    // Following are the Locators for Login Page
    partnersite_dropdown = 'mat-select[placeholder="Partner Sites"]'

    selectPartnersite= '//span[contains(text(),"'
    
    selectPartnersite1= '")]'

    facilities_dropdown = 'mat-select[placeholder="Facilities"]'

    selectFacilty= '//span[contains(text(),"'
    
    selectFacility1= '")]'

    specialties_dropdown = 'mat-select[placeholder="Specialties"]'

    selectSpeciality= '//span[contains(text(),"'
    
    selectSpeciality1= '")]'

    searchName = 'input[data-placeholder="Search"]'

    checkIspresence = '//ng-component/div/div[4]/div/div[1]'

    getname ='#user-name-last-initial'

    nextPage_pagination = 'button[aria-label="Next page"]'

    previousPage_pagination = 'button[aria-label="Previous page"]'

    itemperpage_dropdown = 'mat-select[aria-label="Items per page:"]'

    selectItem= '//span[contains(text(),"'
    
    selectItem1= '")]'

    verifyItemperpage = '//mat-accordion/mat-expansion-panel'

    nextPage = 'button[aria-label="Next page"]'

    previousPage = 'button[aria-label="Previous page"]'

    paginator = '.mat-paginator-range-label'
    //

    //Function for Select Item per page
    itemPerpage(){

        action.ClickElement(this.itemperpage_dropdown)
        action.wait()
        var setitem= this.selectItem + '25' + this.selectItem1;
        action.ClickElementBy_Xpath(setitem)
        action.wait()
    }    

    //Function for Selecting All option for Partnersite dropdown
    selectAllPartnersite(){

        action.ClickElement(this.partnersite_dropdown)
        action.wait()
        var setPartnersite= this.selectPartnersite + 'All' + this.selectPartnersite1;
        action.ClickElementBy_Xpath(setPartnersite)
        action.wait()

    }    

     //Function for Back Item per page to original
     clickNextpage(){

        action.ClickElement(this.nextPage)
        action.wait()

    } 

     //Function for Back Item per page to original
     clickPreviouspage(){

        action.ClickElement(this.previousPage)
        action.wait()

    } 

//Function for Search Specialist
    searchSpecialist(psite, facility, speciality, specialistname){

    action.ClickElement(this.partnersite_dropdown)
    action.wait()
    var setPartnersite= this.selectPartnersite + psite + this.selectPartnersite1;
    action.ClickElementBy_Xpath(setPartnersite)
   
    action.wait()
    action.ClickElement(this.facilities_dropdown)
    var setFacility= this.selectFacilty + facility + this.selectFacility1;
    action.ClickElementBy_Xpath(setFacility)

    action.wait()
    action.ClickElement(this.specialties_dropdown)
    var setSpeciality= this.selectSpeciality + speciality + this.selectSpeciality1;
    action.ClickElementBy_Xpath(setSpeciality)

    action.wait()
    action.EnterAndSearch(this.searchName, specialistname)
    action.wait()
    }
//Function for Clicking to Login Button
    clickonLoginBtn(){

   action.ClickElement(this.loginpage_btn)

    }

//Function for Clicking to Login Button
    clickonHumbergerbtn(){

    action.ClickElement(this.Humberger_btn)
 
     }

//Function for Clicking to Logout Button
    clickonLogoutBtn(){

    action.wait()    
   // action.ClickElement(this.Humberger_btn)
    action.ClickElement(this.logoutpage_btn)
         
}

}