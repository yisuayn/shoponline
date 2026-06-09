import Vue from 'vue';

// Element UI 按需引入
import {
  Input,
  Button,
  Row,
  Col,
  Message,
  MessageBox,
  Notification,
  Form,
  FormItem,
  Dialog,
  Checkbox,
  Loading,
  Carousel,
  CarouselItem,
  Radio,        // Radio 组件
  RadioGroup,   // Radio 组组件 - 关键！
  RadioButton,  // Radio 按钮组件
  empty,
  Breadcrumb,
  BreadcrumbItem,
  Table,
  Tabs,
  TabPane,
  Rate, InputNumber,Image,Switch,Cascader
} from 'element-ui';
import {
  Dropdown as ADropdown,
  Modal as AModal,
  message as AMessage,
  notification,
} from 'ant-design-vue';
// ============ 注册 Element UI 组件 ============
const elementComponents = [
  Input, Button, Form, FormItem, Dialog, Checkbox,
  Carousel, CarouselItem, Row, Col, Radio, RadioGroup, RadioButton, empty, Table, Breadcrumb, BreadcrumbItem, Tabs,
  TabPane,Rate, InputNumber,Image,Switch,Cascader
]

elementComponents.forEach(component => {
  Vue.component(component.name, component)
})
// 注册 Element UI 的全局方法
Vue.prototype.$message = Message;
Vue.prototype.$confirm = MessageBox.confirm;
Vue.prototype.$alert = MessageBox.alert;
Vue.prototype.$prompt = MessageBox.prompt;
Vue.prototype.$notify = Notification;

// 注册 Element UI 的指令
Vue.use(Loading.directive);

// ============ 注册 Ant Design Vue 组件 ============
const antdComponents = [
  ADropdown,
]

antdComponents.forEach(component => {
  Vue.component(component.name, component)
})
// 注册 Ant Design Vue 的全局方法
Vue.prototype.$modal = AModal;
Vue.prototype.$message = AMessage; // 注意：会覆盖 Element UI 的 $message
Vue.prototype.$notification = notification;

// 如果两个库的全局方法有冲突，可以重命名
Vue.prototype.$elementMessage = Message;
Vue.prototype.$antdMessage = AMessage;