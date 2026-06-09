<template>
    <el-dialog title="选择收货地址" :visible.sync="dialogVisible" width="600px" @close="handleClose">
        <div class="address-list">
            <div 
                v-for="address in addressList" 
                :key="address.id"
                :class="['address-item', { active: selectedAddressId === address.id }]"
                @click="selectAddress(address.id)"
            >
                <div class="address-info">
                    <div class="address-recipient">
                        <span>{{ address.name }}</span>
                        <span>{{ address.phone }}</span>
                    </div>
                    <div class="address-detail">
                        {{ address.province }} {{ address.city }} {{ address.district }} {{ address.detail }}
                    </div>
                    <div class="address-tag" v-if="address.isDefault">
                        <span class="default-tag">默认</span>
                    </div>
                </div>
                <div class="address-actions">
                    <el-button type="text" @click.stop="editAddress(address)">编辑</el-button>
                    <el-button type="text" @click.stop="deleteAddress(address.id)">删除</el-button>
                </div>
            </div>
        </div>

        <div class="add-address">
            <el-button type="primary" plain @click="showAddAddress">+ 新增地址</el-button>
        </div>

        <span slot="footer" class="dialog-footer">
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" @click="confirmAddress">确定</el-button>
        </span>

        <!-- 新增/编辑地址弹窗 -->
        <AddressForm 
            :visible.sync="formVisible" 
            :address="currentAddress"
            @success="handleAddressSuccess"
        />
    </el-dialog>
</template>

<script>
// import { getAddressList, deleteAddress } from '@/api/modules/user'
import AddressForm from './AddressForm.vue'

export default {
    name: 'AddressDialog',
    components: {
        AddressForm
    },
    props: {
        visible: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            dialogVisible: false,
            addressList: [],
            selectedAddressId: null,
            formVisible: false,
            currentAddress: null
        }
    },
    watch: {
        visible(newVal) {
            this.dialogVisible = newVal
            if (newVal) {
                this.fetchAddressList()
            }
        },
        dialogVisible(newVal) {
            if (!newVal) {
                this.$emit('update:visible', false)
            }
        }
    },
    methods: {
        async fetchAddressList() {
            try {
                const res = await getAddressList()
                this.addressList = res.data
                // 选中默认地址
                const defaultAddress = this.addressList.find(addr => addr.isDefault)
                if (defaultAddress) {
                    this.selectedAddressId = defaultAddress.id
                }
            } catch (error) {
                console.error('获取地址列表失败:', error)
            }
        },
        selectAddress(id) {
            this.selectedAddressId = id
        },
        confirmAddress() {
            const selected = this.addressList.find(addr => addr.id === this.selectedAddressId)
            if (selected) {
                this.$emit('confirm', selected)
                this.dialogVisible = false
            } else {
                this.$message.warning('请选择收货地址')
            }
        },
        showAddAddress() {
            this.currentAddress = null
            this.formVisible = true
        },
        editAddress(address) {
            this.currentAddress = address
            this.formVisible = true
        },
        async deleteAddress(id) {
            try {
                await this.$confirm('确定要删除这个地址吗？', '提示', {
                    type: 'warning'
                })
                await deleteAddress(id)
                this.$message.success('删除成功')
                this.fetchAddressList()
            } catch (error) {
                if (error !== 'cancel') {
                    this.$message.error('删除失败')
                }
            }
        },
        handleAddressSuccess() {
            this.formVisible = false
            this.fetchAddressList()
        },
        handleClose() {
            this.selectedAddressId = null
        }
    }
}
</script>

<style lang="scss" scoped>
.address-list {
    max-height: 400px;
    overflow-y: auto;

    .address-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px;
        border: 1px solid #e8e8e8;
        margin-bottom: 10px;
        cursor: pointer;
        transition: all 0.3s;

        &:hover {
            border-color: #e4393c;
        }

        &.active {
            border-color: #e4393c;
            background: #fff0f0;
        }

        .address-info {
            flex: 1;

            .address-recipient {
                margin-bottom: 8px;

                span {
                    margin-right: 15px;
                    color: #333;
                }
            }

            .address-detail {
                color: #666;
                font-size: 14px;
                margin-bottom: 5px;
            }

            .address-tag {
                .default-tag {
                    background: #e4393c;
                    color: #fff;
                    padding: 2px 8px;
                    border-radius: 2px;
                    font-size: 12px;
                }
            }
        }

        .address-actions {
            display: none;

            .el-button {
                padding: 0 5px;
            }
        }

        &:hover .address-actions {
            display: block;
        }
    }
}

.add-address {
    margin-top: 15px;
    text-align: center;
}
</style>