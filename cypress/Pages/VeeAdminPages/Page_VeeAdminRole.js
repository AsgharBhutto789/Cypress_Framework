import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeAdmin_RolePage{

    rolemanagement_tab = 'div[aria-posinset="2"]'
    addNewRole_btn = ' //span[contains(text(), "Add Role")]'
    roleName_Feilds = 'input[data-placeholder= "Role Name"]'
    save_btn ='//span[contains(text(), " Save ")]'
    rollList = '//li[contains(text(), "1234")]'
    addPermission_btn = '//span[contains(text(), "Add Permission")]'
 //Function for Navigating to Veedoc Url


    

    ClickOnrole_tab()
    {

        action.wait()
        action.ClickElement(this.rolemanagement_tab)
    
        }

    ClickaddRole_btn(){
            action.wait()
            action.ClickElementBy_Xpath(this.addNewRole_btn)
        
            }
      ClickNewAddedRoll(){
      action.wait()
      action.ClickElementBy_Xpath(this.rollList)
     }
    AddRole(roleName)
    {
     
      action.SetText(this.roleName_Feilds, roleName)     
    }

    ClickOnSave_btn(){
        action.wait()

        action.ClickElementBy_Xpath(this.save_btn)
    
        }
     ClickOnAddPermission_btn(){
       action.wait()
       action.ClickElementBy_Xpath(this.addPermission_btn)
      
       }



}