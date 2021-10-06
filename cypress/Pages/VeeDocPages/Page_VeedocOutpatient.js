//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeDoc_OutpatientPage{

    // Following are the Locators for Outpatient Page
    todaysAppointment_tab = '#mat-tab-label-10-0'

    searchAppointment_tab = '#mat-tab-label-10-1'

    appointmentHistory_tab = '#mat-tab-content-10-2'

    unassignedNotes_tab = '#mat-tab-content-10-3'

    quickButton_btn = '.btn-vm-icon'

    refresh_icon = '.icon_vm_refresh'

    endpoints_menu = '.icon_vm_endpoints'

    firstName = '#mat-input-9'

    lastName = '#mat-input-10'

    email = '#mat-input-11'

    reason = '#mat-input-12'

    mobileNumber_Countryselection = '//*[@id="ngx-mat-intl-tel-input-1"]/div/button'

    selectcountry = '//*[@id="mat-menu-panel-1"]/div/button[3]'

    cellNumber = '#mat-input-13'

    create_btn = '//span[contains(text(),"Create")]'

    close_btn = '//span[contains(text(),"Close")]'
//


   
    Endpoint(){
action.wait('6000')
    action.ClickElement(this.endpoints_menu)
    //action.locateby_xpath(this.logoutpage_btn)

    }

    clickonLogoutBtn(){

    action.wait()    
    action.ClickElement(this.Humberger_btn)
    action.ClickElement(this.logoutpage_btn)
         
}

}