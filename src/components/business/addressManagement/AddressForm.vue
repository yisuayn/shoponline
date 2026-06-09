<template>
    <el-dialog :title="isEdit ? '编辑地址' : '新增地址'" :visible.sync="dialogVisible" :z-index="2000" append-to-body width="500px">
        <el-form :model="formData" :rules="rules" ref="addressForm" label-width="80px">
            <el-form-item label="收货人" prop="name">
                <el-input v-model="formData.name" placeholder="请输入收货人姓名" />
            </el-form-item>

            <el-form-item label="手机号" prop="phone">
                <el-input v-model="formData.phone" placeholder="请输入手机号" />
            </el-form-item>

            <el-form-item label="省份" prop="province">
                <el-cascader
                    v-model="regionValue"
                    :options="regionOptions"
                    :props="{ value: 'name', label: 'name', children: 'children' }"
                    placeholder="请选择省/市/区"
                    @change="handleRegionChange"
                />
            </el-form-item>

            <el-form-item label="详细地址" prop="detail">
                <el-input type="textarea" v-model="formData.detail" placeholder="请输入详细地址" rows="3" />
            </el-form-item>

            <el-form-item label="设为默认">
                <el-switch v-model="formData.isDefault" />
            </el-form-item>
        </el-form>

        <span slot="footer">
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" @click="submitForm" :loading="submitting">确定</el-button>
        </span>
    </el-dialog>
</template>

<script>
// import { addAddress, updateAddress } from '@/api/modules/user'

export default {
    name: 'AddressForm',
    props: {
        visible: {
            type: Boolean,
            default: false
        },
        address: {
            type: Object,
            default: null
        }
    },
    data() {
        return {
            dialogVisible: false,
            submitting: false,
            formData: {
                name: '',
                phone: '',
                province: '',
                city: '',
                district: '',
                detail: '',
                isDefault: false
            },
            regionValue: [],
            regionOptions: [], // 省市区数据，可从API获取
            rules: {
                name: [
                    { required: true, message: '请输入收货人姓名', trigger: 'blur' }
                ],
                phone: [
                    { required: true, message: '请输入手机号', trigger: 'blur' },
                    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
                ],
                province: [
                    { required: true, message: '请选择省/市/区', trigger: 'change' }
                ],
                detail: [
                    { required: true, message: '请输入详细地址', trigger: 'blur' }
                ]
            }
        }
    },
    computed: {
        isEdit() {
            return !!this.address
        }
    },
    watch: {
        visible(newVal) {
            this.dialogVisible = newVal
            if (newVal && this.address) {
                this.initFormData()
            } else if (newVal) {
                this.resetForm()
            }
        },
        dialogVisible(newVal) {
            if (!newVal) {
                this.$emit('update:visible', false)
                this.resetForm()
            }
        }
    },
    mounted() {
        this.fetchRegionOptions()
    },
    methods: {
        initFormData() {
            this.formData = { ...this.address }
            this.regionValue = [this.address.province, this.address.city, this.address.district]
        },
        resetForm() {
            this.formData = {
                name: '',
                phone: '',
                province: '',
                city: '',
                district: '',
                detail: '',
                isDefault: false
            }
            this.regionValue = []
            if (this.$refs.addressForm) {
                this.$refs.addressForm.resetFields()
            }
        },
        async fetchRegionOptions() {
            // 获取省市区数据
            // const res = await getRegionList()
            // this.regionOptions = res.data
        },
        handleRegionChange(value) {
            if (value && value.length === 3) {
                this.formData.province = value[0]
                this.formData.city = value[1]
                this.formData.district = value[2]
            }
        },
        async submitForm() {
            try {
                await this.$refs.addressForm.validate()
                this.submitting = true

                if (this.isEdit) {
                    await updateAddress({ ...this.formData, id: this.address.id })
                    this.$message.success('修改成功')
                } else {
                    await addAddress(this.formData)
                    this.$message.success('添加成功')
                }

                this.$emit('success')
                this.dialogVisible = false
            } catch (error) {
                console.error('保存地址失败:', error)
                this.$message.error('保存失败')
            } finally {
                this.submitting = false
            }
        }
    }
}
</script>