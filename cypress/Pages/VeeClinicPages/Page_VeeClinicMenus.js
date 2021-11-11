//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class


export class VeeClinic_MenusPage{

    // Following are the Locators for Navigating to Menus Page
 
    dashboard_menu = '.icon_vm_dashboard'

    patients_menu = '.icon-vm-patient'

    facilities_menu = '.icon_vm_hospital'

    specialist_menu = '.icon_vm_specialist'

    user_menu = '.icon_vm_user'

    schedule_menu = '.icon_vm_scheduler'

    analytics_menu = '.icon_vm_reports'

    log_menu = '.icon_vm_log'

    tableausite_menu = '.icon_vm_lab_report'

    workflow_menu = '.icon_vm_document'

    veeclinic_menu = '.icon_vm_clinic'

    rpm_menu = '.icon-vm-lt-rpm16'

    logout_menu = '.icon_vm_logout'

    userProfile = '#profile'

    navigateto_logo = '.nav-logo'
//

   
    navigateToTab(tabname)
    {
        action.wait()
        action.wait()
        action.wait()
    action.wait()
     if(tabname == "Patient")
     {
         
    action.ClickElement(this.patients_menu)


     }

    }

    clickonLogoutBtn() {
        
    
    action.wait()    
    action.ClickElement(this.Humberger_btn)
    action.ClickElement(this.logoutpage_btn)
         
}

}