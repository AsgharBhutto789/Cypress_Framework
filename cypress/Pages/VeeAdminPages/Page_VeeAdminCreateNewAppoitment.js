//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class CreateNewSession_Page{

    // Following are the Locators for Create New Session Modal Dialog Page
    
    facilities = '//span[@class="ng-tns-c117-9 ng-star-inserted"]'
    
    selectSpeciality = '#mat-select-value-9'

    selectCardiology = '//span[contains(text(), "Cardiology")]'

    selectEndpoint = '#mat-select-value-7'

    ClickonEndpoint = '//span[contains(text(), "zeeshan")]'

    medicalRecordNumber = '#mat-input-0'

    firstName = '#mat-input-2'

    lastName = '#mat-input-1'

    dob = '#mat-input-3'

    reasonforRequest = '#mat-input-5'

    lastwellknown = '#mat-radio-13'

    physician = '#mat-input-12'

    physicianCell = '#mat-input-13'

    clickcountry = '//*[@id="ngx-mat-intl-tel-input-0"]/div/button'

    selectcountry = '//*[@id="mat-menu-panel-0"]/div/button[3]/div[2]'

    submit_btn = '//span[contains(text(),"Submit")]'

    Verify_SessionCreated = '//*[@id="mCSB_2_container"]/table/tbody/tr[1]/td[6]'

//

    constructor(CreateNewSession_Page){

        this.CreateNewSession_Page=CreateNewSession_Page;
    }
  
    createNewSession(fName, lName, doB, MRN, requestReason, physicianName, pCell ){

        action.SetText(this.firstName, fName)
        action.SetText(this.lastName, lName)
        action.SetText(this.dob, doB)
        action.SetText(this.medicalRecordNumber, MRN)
        action.SetText(this.reasonforRequest, requestReason)
        action.ClickRadioButton(this.lastwellknown)
        action.SetText(this.physician, physicianName)
        action.ClickElementBy_Xpath(this.clickcountry)
        action.ClickElementBy_Xpath(this.selectcountry)
        
        action.ForceEnableElement(this.physicianCell)

        action.SetText(this.physicianCell, pCell)

        action.ClickElementBy_Xpath(this.submit_btn)
        action.wait()
   
    }

    selectEndpointAndSpeciality(abc){
    if(abc = 'MyEndpoint'){

    action.wait('5000')    
    action.ClickElement(this.selectSpeciality)
    action.ClickElementBy_Xpath(this.selectCardiology)

    action.ClickElement(this.selectEndpoint)
    action.ClickElementBy_Xpath(this.ClickonEndpoint)
         
}}

}