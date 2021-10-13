import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeAdmin_RolePage{

    rolemanagement_tab = 'div[aria-posinset="2"]'
    addNewRole_btn = ' //span[contains(text(), "Add Role")]'
    roleName_Feilds = 'input[data-placeholder= "Role Name"]'
    save_btn ='//span[contains(text(), " Save ")]'
    rollList = '//li[contains(text(), "1234")]'
    addPermission_btn = '//span[contains(text(), "Add Permission")]'
    checkOnRoll = '//*[@class="vm-heading"]//tr[2]//td[3]//span[@class="mat-checkbox-inner-container mat-checkbox-inner-container-no-side-margin"]'
    delete_Permisson= '//i[contains(text(), "delete")]'
    successmessage = 'p[.class="toast-message"]'
    add_Btn = '//*[@class="mat-focus-indicator mat-raised-button mat-button-base mat-primary"]'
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
      ClickNewAddedRole(){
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

       CheckOnPermission(){
        action.wait()
        action.ClickElementBy_Xpath(this.checkOnRoll)
       
        }

       ClickOnAddNew_Btn(){
        action.wait()
        action.ClickElementBy_Xpath(this.add_Btn)
       
        }

       ClickOndelete_btn()
       {
   
           action.wait()
           action.ClickElementBy_Xpath(this.delete_Permisson)      
           }

}