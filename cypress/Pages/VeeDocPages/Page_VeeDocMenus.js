//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeDoc_MenusPage{


    // Following are the Locators for Menu Navigation Pages
    inpatient_menu = '.icon_vm_inpatient'

    outpatient_menu = '.icon_vm_outpatient'

    groupvisit_menu = '.icon-vm-lt-group'

    rpm_menu = '.icon-vm-lt-rpm16'

    messages_menu = '.icon_vm_chat'

    schedule_menu = '.icon_vm_scheduler'

    endpoints_menu = '.icon_vm_endpoints'

    radiology_menu = '.icon_vm_raiology'

    logout_menu = '.icon_vm_logout'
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