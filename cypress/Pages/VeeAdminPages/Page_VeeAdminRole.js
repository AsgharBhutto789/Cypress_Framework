import { afterEach } from "mocha"
import {Action_Class} from "../../Actions/Page_Actions"


const action= new Action_Class


  
export class VeeAdmin_RolePage{

    rolemanagement_tab = 'div[aria-posinset="2"]'
    InsertRole =
    addNewRole_btn = ' //span[contains(text(), "Add Role")]'
    roleName_Feilds = 'input[data-placeholder= "Role Name"]'

    save_btn ='//span[contains(text(), " Save ")]'   
    roleList =  '//li[text()=" '
    roleList1=  ' "]'

    addPermission_btn = '//span[contains(text(), "Add Permission")]'
    checkOnRoll = '//input[@type ="checkbox" and @value ="2"]'
    delete_Permisson= '//i[contains(text(), "delete")]'
    add_Btn = '//span[text() = "Add"]'
    permissionName ='//td[text() = "View Specialist Schedule"]'
    GridEmpty = '//*[text() = " No permission added "]'
   
 //Function for Navigating to role tab
    role_tab()
    {
        action.wait()
        action.ClickElement(this.rolemanagement_tab)
    }
    
 //Function for Adding a new role
    addRole()
    {
        action.wait()
        action.ClickElementBy_Xpath(this.addNewRole_btn)
        
    }

 //Function for clicking on added role
    newAddedRole(RoleName) {
      action.wait()
      const role= this.roleList + RoleName + this.roleList1
      action.ClickElementBy_Xpath(role)
     }

 //Function for inserting role name
    insertRole(rolenum)
    {
      action.SetText(this.roleName_Feilds, rolenum)    
      action.wait()
        action.ClickElementBy_Xpath(this.save_btn)  
    }

 //Function for clicking on add permission button  
    addPermission(){

       action.wait()
       action.ClickElementBy_Xpath(this.addPermission_btn)
       }

 //Function for check on permission check box  
    permission(){

        action.wait()
        action.ForceEnableElementBy_Xpath(this.checkOnRoll)
        }


   //Function for add on permission add button  
    addNewPermission(){
        action.wait()
        action.ClickElementBy_Xpath(this.add_Btn)
        }

   //Function for delete Permission  
    deletePermission(){

        action.wait()
        action.ClickElementBy_Xpath(this.delete_Permisson)      
       }

}